'use strict';

// Account deletion (main process side), DELETE /api/user/delete-account.
//
// The server wants a second proof: the password, or a sign-in of this session
// that is at most five minutes old (accounts without a password or with a
// second factor). Only its explicit confirmation counts as deleted; every other
// answer, and no answer, leaves the session and the computer untouched. The
// request is never repeated on its own, except once after a token renewal.

const DELETE_PATH = '/api/user/delete-account';
// DONE: gone. SWEEPING / RETRYING: locked, the server finishes the deletion.
const CONFIRMED = new Set(['DONE', 'SWEEPING', 'RETRYING']);
// The server answers while it deletes; a long account takes its time.
const TIMEOUT_MS = 120000;

/** @returns {{ success: true } | { success: false, reason: string }} */
function readAnswer(status, data) {
  if (status >= 200 && status < 300) {
    return data?.success === true && CONFIRMED.has(data.status) ? { success: true } : { success: false, reason: 'failed' };
  }
  // An earlier attempt whose answer never arrived did delete it.
  if (status === 403 && data?.error === 'Account has been deleted') return { success: true };
  if (status === 403 && data?.code === 'INVALID_PASSWORD') return { success: false, reason: 'wrong_password' };
  if (status === 403 && data?.code === 'REAUTH_REQUIRED') return { success: false, reason: 'reauth' };
  if (status === 401) return { success: false, reason: 'reauth', unauthorized: true };
  if (status === 429) return { success: false, reason: 'too_many' };
  return { success: false, reason: 'failed' };
}

async function deleteAccount({ axios, apiBaseUrl, getToken, refreshToken, ownerOf, shownUserId, password, log }) {
  const send = async token => {
    try {
      const response = await axios.delete(`${apiBaseUrl}${DELETE_PATH}`, {
        headers: { Authorization: `Bearer ${token}` },
        data: typeof password === 'string' && password ? { password } : {},
        timeout: TIMEOUT_MS
      });
      return readAnswer(response.status, response.data);
    } catch (error) {
      // Never log the error object: it carries the password in its request.
      log.info('Account deletion refused or unanswered:', error.response?.status || error.code || 'no answer');
      if (!error.response) return { success: false, reason: 'no_answer' };
      return readAnswer(error.response.status, error.response.data);
    }
  };

  const token = await getToken();
  if (!token) return { success: false, reason: 'reauth' };
  // Only the account the person sees on the screen.
  if (shownUserId && ownerOf(token) !== shownUserId) return { success: false, reason: 'reauth' };
  let result = await send(token);
  if (result.unauthorized && (await refreshToken()).success) {
    const renewed = await getToken();
    // Never with the session of another account.
    if (renewed && ownerOf(renewed) === ownerOf(token)) result = await send(renewed);
  }
  return result.success ? { success: true } : { success: false, reason: result.reason };
}

module.exports = { DELETE_PATH, deleteAccount };
