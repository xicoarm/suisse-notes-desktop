# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [4.7.25](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.24...v4.7.25) (2026-12-22)


### Features

* **recording:** a system notification when the app itself ends a recording (ELECTRON-7M) ([d45e671](https://github.com/xicoarm/suisse-notes-desktop/commit/d45e671a2c8ca3dd303c7980c5ed366f8a9085ab))


### Bug Fixes

* **auth:** a rejected session does not sign out under a running recording ([8438d1f](https://github.com/xicoarm/suisse-notes-desktop/commit/8438d1fae1b6969b9119372ed411c9a378cb6913))
* **layout:** "Sign out" in the header menu waits for a running recording ([8bbfdf3](https://github.com/xicoarm/suisse-notes-desktop/commit/8bbfdf3eaac3582e713d27c7b6d877eed60fa7a7))
* **minutes:** stop asking for the balance of a deleted account every minute ([b63b20b](https://github.com/xicoarm/suisse-notes-desktop/commit/b63b20befececad68b5a746d3dd6b1f53911e566))
* **recorder:** a microphone lost during a pause no longer ends the recording on resume (ELECTRON-7K, 7M, 60) ([2023b74](https://github.com/xicoarm/suisse-notes-desktop/commit/2023b74c819aafe492898949a55b348702a958c5))
* **recorder:** a sleep during a source write no longer stops the recording (ELECTRON-7K, 7M, 7Q) ([36f7b9d](https://github.com/xicoarm/suisse-notes-desktop/commit/36f7b9df16d2e81f33d4c2100eff5eb60b506e81))
* **recorder:** system sleep is not counted as a save backlog (ELECTRON-7K, 7M, 7Q) ([161da71](https://github.com/xicoarm/suisse-notes-desktop/commit/161da71ce99bb6afcb8cb32dc96bb829ae3a7b21))
* **recording:** a locked state file no longer reports a saved recording as failed (ELECTRON-9E) ([a499e12](https://github.com/xicoarm/suisse-notes-desktop/commit/a499e124e152195026df70d590fda77d5d258d44))
* **recording:** a locked state file no longer turns a saved chunk into a failed one (ELECTRON-9E, 9D) ([3430eb7](https://github.com/xicoarm/suisse-notes-desktop/commit/3430eb7309f0db282e8d3a6e9a8a5410412987cf))
* **recording:** tell the person when system audio was stopped by a sleep, also when the computer slept first (ELECTRON-9A) ([b045ddf](https://github.com/xicoarm/suisse-notes-desktop/commit/b045ddf4bf16b1c5e31b546cef13eab24ea64edf))
* **recording:** the system audio notice after a sleep also comes when a chunk was saved meanwhile (ELECTRON-9A) ([6e517de](https://github.com/xicoarm/suisse-notes-desktop/commit/6e517dec0d2175aa8fbef7c52226a5519b8b481d))
* **recovery:** a file manager's files no longer stop a recording's recovery or upload (ELECTRON-8R) ([2e36829](https://github.com/xicoarm/suisse-notes-desktop/commit/2e3682962730be4c5b1a0b77c4ccea6a21bb7239))
* **settings:** "Delete account" works again (ELECTRON-87) ([d6e7aa7](https://github.com/xicoarm/suisse-notes-desktop/commit/d6e7aa703504dd1db5380a6a60eb428c65a9f961))
* **settings:** account deletion only for the account shown on the screen (ELECTRON-87) ([6e55886](https://github.com/xicoarm/suisse-notes-desktop/commit/6e558863c5e97db6c239ad0f3670f7bd7da2fb30))
* **upload:** a 408 answer is tried again instead of ending the upload (ELECTRON-9C) ([b2017f2](https://github.com/xicoarm/suisse-notes-desktop/commit/b2017f25229864bf9b8c05d466ff7038875c716b))
* **upload:** being offline is no server timeout and uses up no upload attempt (ELECTRON-9B) ([8e07dbe](https://github.com/xicoarm/suisse-notes-desktop/commit/8e07dbe628e75146dc73d5b26c77dc979278ab8b))
* **upload:** only a server that was never reached counts as being offline ([4ce3fda](https://github.com/xicoarm/suisse-notes-desktop/commit/4ce3fda4f029720a98a98c7e9953e4e601ce3e0a))

### [4.7.24](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.23...v4.7.24) (2026-11-24)


### Bug Fixes

* **recorder:** a standing audio clock no longer freezes the time shown, and the live mix is repaired ([6fcd4cb](https://github.com/xicoarm/suisse-notes-desktop/commit/6fcd4cb3ebdcd6f8d997bbefe27b2c615de51db4))
* **upload:** a final server status ends the upload re-check ([89f1048](https://github.com/xicoarm/suisse-notes-desktop/commit/89f1048e3a72dd74afdd83fdf800741b1e467ffa))
* **upload:** startup recovery treats a parked recording as settled ([5f6d78e](https://github.com/xicoarm/suisse-notes-desktop/commit/5f6d78ead9dc72d06f6f3e415d086061f30be341))

### [4.7.23](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.22...v4.7.23) (2026-11-17)


### Features

* add report-content entry points (About page, history cards) ([0a04934](https://github.com/xicoarm/suisse-notes-desktop/commit/0a04934e327925575097477ed408dd36f7ef1f84))

### [4.7.22](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.21...v4.7.22) (2026-11-16)


### Features

* **login:** Sign in with Apple on desktop (and the phone app login page) ([5b20832](https://github.com/xicoarm/suisse-notes-desktop/commit/5b2083280fdaa49d54c3dc439042dc20a916210b))
* **recorder:** a microphone that is not heard is announced outside the app window ([fffdeb0](https://github.com/xicoarm/suisse-notes-desktop/commit/fffdeb03700f2bdf8b4e8af94ad45276ba3a46b1))


### Bug Fixes

* **recorder:** microphone notices keep a 10-minute distance and name no device ([9743116](https://github.com/xicoarm/suisse-notes-desktop/commit/97431167dbf6fc4b9a915391c88f4223ceea799f))
* **reporting:** keep owner, count and expiry keys and true/false/null; more credential names ([c9c0de9](https://github.com/xicoarm/suisse-notes-desktop/commit/c9c0de9f7f858a6d5043c98d57b06a5744efceef))
* **reporting:** main-process failures reach Sentry, as a list of real failures only ([bc91d8d](https://github.com/xicoarm/suisse-notes-desktop/commit/bc91d8d51851db0e1c987213814da0e3058d2a75))
* **reporting:** recovery failures as errors with their cause, credentials removed by key name and whole value ([4056ad3](https://github.com/xicoarm/suisse-notes-desktop/commit/4056ad3cb36fc7b957d2a57af86f868f0033d0e9))
* **reporting:** scrub redirected app folders and the user name, and only whole folder names ([324a651](https://github.com/xicoarm/suisse-notes-desktop/commit/324a651f9215d094daad03a09cde154b399171ac))
* **reporting:** scrub user folders fully, one event per failure, a daily budget per installation ([aae7851](https://github.com/xicoarm/suisse-notes-desktop/commit/aae7851d7479f90e0ee0eb6ca12b66787ee81b96))

### [4.7.21](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.20...v4.7.21) (2026-11-14)


### Features

* **login:** e-mail first, then the right sign-in method, when the server switch allows it ([e1e92db](https://github.com/xicoarm/suisse-notes-desktop/commit/e1e92db), [49b5cae](https://github.com/xicoarm/suisse-notes-desktop/commit/49b5cae)), #63


### Bug Fixes

* **recorder:** a stalled live mix no longer stops a recording whose lanes still save audio ([9ef35ab](https://github.com/xicoarm/suisse-notes-desktop/commit/9ef35ab), [c042a59](https://github.com/xicoarm/suisse-notes-desktop/commit/c042a59), [7828112](https://github.com/xicoarm/suisse-notes-desktop/commit/7828112)), #60

### [4.7.20](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.19...v4.7.20) (2026-11-14)


### Bug Fixes

* **recorder:** rebuild from measured lengths when the predicted length misses (ELECTRON-73) ([b063ade](https://github.com/xicoarm/suisse-notes-desktop/commit/b063adef3cfcdbd792a5fb9a1b0e494de103bbe4))
* **recorder:** warn when a rebuild exceeds the timing tolerance (ELECTRON-73) ([75e06f9](https://github.com/xicoarm/suisse-notes-desktop/commit/75e06f9c4885b719d5048ba8698edbe1217a1f7c))

### [4.7.19](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.18...v4.7.19) (2026-11-12)

### [4.7.18](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.17...v4.7.18) (2026-11-11)


### Features

* **mobile:** App Store texts per language and the iPad screenshot slot via the API ([2b29d8d](https://github.com/xicoarm/suisse-notes-desktop/commit/2b29d8d6aabf8abde9ff3c738039bf88a784376c))
* **mobile:** ios-submit can withdraw a version from App Store review ([7b9f6a1](https://github.com/xicoarm/suisse-notes-desktop/commit/7b9f6a13639aa891a9a6d9cbafae69052f1f27d6))
* **mobile:** replace the iPhone App Store screenshots via the API ([1937b55](https://github.com/xicoarm/suisse-notes-desktop/commit/1937b554a9c32e36ace5d721e41636d2d4a18861))
* **recorder:** customers restore a recording whose saving failed in the app, for its owner only ([10603eb](https://github.com/xicoarm/suisse-notes-desktop/commit/10603eb9a052d1c15765bb793379dff3e7aac792))


### Bug Fixes

* **mobile:** withdraw finds the version in a review submission ([477db77](https://github.com/xicoarm/suisse-notes-desktop/commit/477db7703893ec275565588a82cfa2d25440ce79))
* **mobile:** withdraw looks only at open review submissions ([2da0d44](https://github.com/xicoarm/suisse-notes-desktop/commit/2da0d44c7f1d050063585da38f7b62bd47bf3b1e))
* **recorder:** finalize native sources when the timestamp resampler fails (ELECTRON-7R) ([3521c2d](https://github.com/xicoarm/suisse-notes-desktop/commit/3521c2df87311c55b6c9b454db7185a0f1bc9744))
* **support:** rebuild never writes through a planted link and keeps its report ([469209c](https://github.com/xicoarm/suisse-notes-desktop/commit/469209c39497d044911522734c0f396e60af54d1))
* **upload:** a recording made here never takes the signed-in account as owner ([3a6da0e](https://github.com/xicoarm/suisse-notes-desktop/commit/3a6da0eaf83a93a7765cb61a6263f4744c9dcc4f))

### [4.7.17](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.16...v4.7.17) (2026-10-18)


### Features

* **auth:** ask for the second factor in the app password sign-in ([199f73a](https://github.com/xicoarm/suisse-notes-desktop/commit/199f73ae144ecdf5cfbcba2d659edb8688726ac4))
* **desktop:** main-process second factor for the password sign-in ([e1c7816](https://github.com/xicoarm/suisse-notes-desktop/commit/e1c78164d7dfb23abef7eb25f87a08c70c582819))
* **i18n:** texts for the second factor in the password sign-in ([1a8f41f](https://github.com/xicoarm/suisse-notes-desktop/commit/1a8f41fb0b480e1974041fb211f7d8025867fd58))


### Bug Fixes

* **auth:** ignore a late second-factor answer; nginx 429 page means too many attempts ([9288f5b](https://github.com/xicoarm/suisse-notes-desktop/commit/9288f5b5d65357b9502d4f8a2ae612725193874c))
* **device:** no recorder transfer while the user records in the app ([be28709](https://github.com/xicoarm/suisse-notes-desktop/commit/be28709eb4bbbe297d81b0fdeb304e6925dedb4e))
* **e2e:** test runs never take over the suissenotes:// links ([eee8bfd](https://github.com/xicoarm/suisse-notes-desktop/commit/eee8bfd02d1009dc067f20640f0a02cba114d90c))
* **mobile:** upload Suisse Meets Pro recordings without the context prompt ([28118ee](https://github.com/xicoarm/suisse-notes-desktop/commit/28118eed1ab77c462929e04847f951febd877e2e))
* **prep:** close the review gaps of the Pro prompt hold ([bf66f16](https://github.com/xicoarm/suisse-notes-desktop/commit/bf66f16a8ffed2ae98a1e2e6040da589700cd31a))
* **prep:** keep the Suisse Meets Pro prompt out of the phone recording ([52a7dcd](https://github.com/xicoarm/suisse-notes-desktop/commit/52a7dcd9d3d9d90eebe28dac0c8e8e1bab9e6353))
* **sentry:** drop expected second-factor answers (mistyped, expired, rate-limited codes) ([7bb4594](https://github.com/xicoarm/suisse-notes-desktop/commit/7bb4594342680c33f483353fc7ff5fe0dcfdd345))
* **upload:** say "uploaded, transcript is being created" instead of "ready" ([9406e48](https://github.com/xicoarm/suisse-notes-desktop/commit/9406e4810471654320fc5748a08ed752e67fbc49))

### [4.7.16](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.15...v4.7.16) (2026-10-10)


### Features

* **i18n:** texts for sign-in, registration, SSO, microphone and navigation problems 38215cb


### Bug Fixes

* **auth:** log customer-fixable registration refusals as info, not Sentry warnings bd4186c
* **auth:** translated sign-in errors, SSO results handled app-wide, entry telemetry 5c1fa49
* **minutes:** key the shared balance request by token, drop it on logout a2d88b7
* **minutes:** never auto-stop a recording at an unconfirmed balance f837720
* **minutes:** only a server-confirmed empty balance blocks recording or upload dee81d8
* **nav:** say why navigation is blocked during a recording or upload be022b2
* **record:** translated microphone-denied guidance with an open-settings button 24b05ed
* **sales:** "get more minutes" dialog validates on click, organisation optional 44b4802
* **sso:** never apply an SSO result while a user is signed in 4580a6d
* **upload:** do not start an upload after the page was left during the balance check 1ce16b0
* **upload:** translated upload errors and file toasts on Record and Upload pages 484d74e

### [4.7.15](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.14...v4.7.15) (2026-10-05)


### Features

* **record:** live meter for system audio - see that the other side of the call is heard cf8c575

### [4.7.14](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.13...v4.7.14) (2026-10-05)


### Bug Fixes

* **system-audio:** record every output device - process loopback cannot hear Teams calls 3d4534c

### [4.7.13](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.12...v4.7.13) (2026-10-04)


### Features

* **microphone:** automatic microphone — the one the meeting uses 71bb44e


### Bug Fixes

* **system-audio:** record the meeting on every Windows output device 90421df

### [4.7.12](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.11...v4.7.12) (2026-09-30)


### Features

* **update:** find updates earlier and say so while they download ([91e6c38](https://github.com/xicoarm/suisse-notes-desktop/commit/91e6c38089fb961933b96aeeb7f1115516005f85))


### Bug Fixes

* **record:** keep the microphone list current when the probe cannot open a stream (ELECTRON-70) ([1ea165a](https://github.com/xicoarm/suisse-notes-desktop/commit/1ea165a637dd7771928f009e4bb5eb1fa2c27dae))
* **record:** re-read the microphone list before refusing to start ([c18acab](https://github.com/xicoarm/suisse-notes-desktop/commit/c18acabe32f2ab61ac9f346d353056d49cb0744d))
* **record:** wait for the microphone list in flight instead of probing again ([2e433df](https://github.com/xicoarm/suisse-notes-desktop/commit/2e433df289cee724934aba252211f74677605f62))
* **update:** back off after failed downloads and never stage an update twice ([a0b4547](https://github.com/xicoarm/suisse-notes-desktop/commit/a0b45478613b578e32eedc6738e43981fe1d943f))
* **update:** retry dropped downloads at the next check; no macOS re-staging ([324498b](https://github.com/xicoarm/suisse-notes-desktop/commit/324498bbdf72b73ace54d52752ec5bc84e54fa04))

### [4.7.11](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.10...v4.7.11) (2026-09-29)


### Bug Fixes

* **audio:** judge the encoded output by its bytes, not its timestamps (ELECTRON-6V) ([4fb11dc](https://github.com/xicoarm/suisse-notes-desktop/commit/4fb11dcbd7bc46f132bfe24f55a579f33f002d72))
* **audio:** name a superseded assembly that could not be removed ([a72bc5f](https://github.com/xicoarm/suisse-notes-desktop/commit/a72bc5f7ff51c5ef61fd51b386147a2e3fed6a20))
* **audio:** rebuild once when only source timestamps move while saving ([7246f9d](https://github.com/xicoarm/suisse-notes-desktop/commit/7246f9d1cd901fe2a65d5de24b9a15abd1889840))
* **audio:** tidy the rebuild path and bind the receipt to the inspected bytes ([6f520fb](https://github.com/xicoarm/suisse-notes-desktop/commit/6f520fb9a026b0dcd5f69ee1898ce905ca04ecb5))
* **sentry:** no error event when no microphone is connected (ELECTRON-6Z) ([81da541](https://github.com/xicoarm/suisse-notes-desktop/commit/81da5412e41e478a097f060babdcec3064256db2))
* **sentry:** report mic-health verdicts as grouped warnings (ELECTRON-6W) ([dd01574](https://github.com/xicoarm/suisse-notes-desktop/commit/dd01574d8a3c124798257d1ec665556691337b7a))

### [4.7.10](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.9...v4.7.10) (2026-09-25)


### Bug Fixes

* **record:** close the gaps an adversarial review found in sleep handling ([e08821e](https://github.com/xicoarm/suisse-notes-desktop/commit/e08821e49ce28190441be6ad58a75607db3e3f5e))
* **record:** identify the user's mic by id and let failed picks resume recovery ([d88befa](https://github.com/xicoarm/suisse-notes-desktop/commit/d88befae4d5b29061b066e85553bcbe13f4a78ed))
* **record:** judge mic and capture health on awake audio only (ELECTRON-6R) ([41e4b1a](https://github.com/xicoarm/suisse-notes-desktop/commit/41e4b1a81f8a8bdaf7a8781584b092b164f65948))
* **record:** keep the user's own mic protected during device recovery ([5646372](https://github.com/xicoarm/suisse-notes-desktop/commit/5646372674180ab4f7aae9a481d3fa483ee9e350))
* **record:** never prefer the default alias during device-loss recovery ([587844e](https://github.com/xicoarm/suisse-notes-desktop/commit/587844ec375c65b7841daafdbb77b4c35b373f72))
* **record:** resolve the user's mic behind the default selection ([e2f6808](https://github.com/xicoarm/suisse-notes-desktop/commit/e2f6808a29ead1a39357b11004e0a88c59762ae4))

### [4.7.9](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.8...v4.7.9) (2026-09-24)


### Bug Fixes

* **api:** ride out backend restarts and never parse HTML as JSON ([591e7ac](https://github.com/xicoarm/suisse-notes-desktop/commit/591e7accfc2c3033968be59c8b0f51d830c6c1df))
* **minutes:** treat HTML/5xx minutes responses as transient (ELECTRON-6E) ([ce6b55c](https://github.com/xicoarm/suisse-notes-desktop/commit/ce6b55cd5e2c158107da88354fd9201d8db1a85a))
* **upload:** report transient upload failures as warnings ([eb38d97](https://github.com/xicoarm/suisse-notes-desktop/commit/eb38d97ff57e4bb1514a0060076581142ac0ca1b))

### [4.7.8](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.7...v4.7.8) (2026-09-23)


### Bug Fixes

* **recovery:** stop re-recovering settled legacy recordings on every launch ([addaad9](https://github.com/xicoarm/suisse-notes-desktop/commit/addaad9df8c757123be254d158b0ff1e1af795c5))

### [4.7.7](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.6...v4.7.7) (2026-09-23)


### Bug Fixes

* **record:** keep every sample of a native source with overlapping timestamps ([68ae7ed](https://github.com/xicoarm/suisse-notes-desktop/commit/68ae7ed5f90a1daf207d32b0416151b6a01e9114))

### [4.7.6](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.5...v4.7.6) (2026-09-23)


### Bug Fixes

* **mic:** probe the lost microphone and its Default alias last in auto-recovery ([a5cc6f4](https://github.com/xicoarm/suisse-notes-desktop/commit/a5cc6f4b75ea107aa34fe65094c126edb9435adb))
* **record:** don't fail stop on a closed native source that saved no audio ([b9c105c](https://github.com/xicoarm/suisse-notes-desktop/commit/b9c105cd2f77a3a8186db51b82e242e8076f81e3))

### [4.7.5](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.4...v4.7.5) (2026-09-22)


### Bug Fixes

* **desktop:** eliminate Sentry alert noise and fix clipboard copy in Electron ([b5b8727](https://github.com/xicoarm/suisse-notes-desktop/commit/b5b87272b2c8d0beb9f34c68ae6a5383e7a5686e))

### [4.7.4](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.3...v4.7.4) (2026-09-18)


### Features

* **mobile:** native crash reporting and native failures that reach the app ([fa85558](https://github.com/xicoarm/suisse-notes-desktop/commit/fa8555888840b0aa5468bf7abc8da6afe53b7be4))
* **mobile:** native crash reporting and native failures that reach the app ([#13](https://github.com/xicoarm/suisse-notes-desktop/issues/13)) ([194e77b](https://github.com/xicoarm/suisse-notes-desktop/commit/194e77b9c96a7fd3dc26af35457e11532d591d4f))


### Bug Fixes

* **mobile:** keep the iOS Sentry package across Capacitor syncs ([5d886a7](https://github.com/xicoarm/suisse-notes-desktop/commit/5d886a79e4b1e1e96b53fb17f330b1c8f47c1761))
* **record:** translate the recording status line ([6372bb2](https://github.com/xicoarm/suisse-notes-desktop/commit/6372bb2907d8a7d959a1ae2e769fa44ed792f85b))
* **release:** create the release before uploading assets ([c048c89](https://github.com/xicoarm/suisse-notes-desktop/commit/c048c891ee04d8073864aea14ae74a992de4b8df))
* **windows:** read signatures reliably and never pay twice for one file ([63f954d](https://github.com/xicoarm/suisse-notes-desktop/commit/63f954d017c62254ce435c864b85b9fc9e10d189))
* **windows:** sign every shipped binary, not only the installer ([7be1d2e](https://github.com/xicoarm/suisse-notes-desktop/commit/7be1d2e105107cb9d83080be568b8c0f7d830016))
* **windows:** sign native .node modules through a .dll alias ([8170170](https://github.com/xicoarm/suisse-notes-desktop/commit/81701709eccd0650936c07e2a8c335aae4d444ba))

### [4.7.3](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.2...v4.7.3) (2026-09-17)

### [4.7.2](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.1...v4.7.2) (2026-09-17)


### Features

* **desktop:** report every failure to Sentry, not only crashes ([2016308](https://github.com/xicoarm/suisse-notes-desktop/commit/2016308db25f05f5aadac16a8059591b5440bcbc))

### [4.7.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.7.0...v4.7.1) (2026-09-17)


### Bug Fixes

* **record:** show the processing screen during finalization, not an empty page ([bd445c9](https://github.com/xicoarm/suisse-notes-desktop/commit/bd445c9a4f7835a4f048e80a62c9b703b425e223))

## [4.7.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.6.0...v4.7.0) (2026-09-14)


### Features

* **audio:** add durable native-source archive primitives ([32fa3e3](https://github.com/xicoarm/suisse-notes-desktop/commit/32fa3e359937f526a168f5bd10c16f8529e194ba))
* **audio:** reconstruct recordings from preserved native sources ([d39d235](https://github.com/xicoarm/suisse-notes-desktop/commit/d39d23584b71c5a88408f5b42884f00d3e409aa2))
* **ci:** submit iOS releases through the App Store Connect API ([d6f38f1](https://github.com/xicoarm/suisse-notes-desktop/commit/d6f38f16d965186f424881bb347fc5e556ec02f1))
* **mobile:** capture every error type in Sentry, also offline and after crashes ([2dcfc84](https://github.com/xicoarm/suisse-notes-desktop/commit/2dcfc84796afbdbce74d9f54b978d118add25e94))
* **mobile:** detect the device language, translate the remaining UI strings ([736ddb8](https://github.com/xicoarm/suisse-notes-desktop/commit/736ddb8d06b91f58710003cda2725ddecf9b775b))
* **mobile:** group the history list by day ([0974539](https://github.com/xicoarm/suisse-notes-desktop/commit/0974539f6b3eceaf00dd2a62cceff650914259b4))
* **mobile:** sync the oldest recording from the recorder first ([04e4c5b](https://github.com/xicoarm/suisse-notes-desktop/commit/04e4c5bcc455121e30d56079f9cf5d9352ee830e))
* **rebrand:** point desktop and mobile clients at app.suisse-meets.ch ([9ed44ef](https://github.com/xicoarm/suisse-notes-desktop/commit/9ed44ef33f569e5d5dff9e4cdb18a1642365c80a))


### Bug Fixes

* **android:** declare the browser helper activity inside <application> ([3ae8104](https://github.com/xicoarm/suisse-notes-desktop/commit/3ae81046e00311d7c78b10e4ee43eb2bf2c55d47))
* **android:** keep recordings in app-private storage; real disk-space checks ([42c0310](https://github.com/xicoarm/suisse-notes-desktop/commit/42c031033d66ac41dd3c10eb101e300ce4eca799))
* **android:** stop the app freezing after returning from the transcript browser ([2bb7726](https://github.com/xicoarm/suisse-notes-desktop/commit/2bb77265f405d7f566c7ac18ccca3dd0fbac5c5c))
* append desktop chunk integrity without growing copies ([31df006](https://github.com/xicoarm/suisse-notes-desktop/commit/31df006fc588040bf32c0681e5e424aaf5e0ea7a))
* **audio:** block incomplete system-audio finalization and uploads ([bbe04b5](https://github.com/xicoarm/suisse-notes-desktop/commit/bbe04b536067ecb4be65e6fa1495709a70b9abdb))
* **audio:** capture native sources before the live mixer ([64961cf](https://github.com/xicoarm/suisse-notes-desktop/commit/64961cf27c75eda597098ae9896b7a8ad3944c8c))
* **audio:** keep desktop video paired during loopback retries ([2478ef4](https://github.com/xicoarm/suisse-notes-desktop/commit/2478ef4168bfa9f3a9ed555c4aff61715f974b2e))
* **audio:** keep local deletion opt-in after accepted uploads ([ff31287](https://github.com/xicoarm/suisse-notes-desktop/commit/ff312876748f701f1fda7504c8f61bf825d689c3))
* **audio:** preserve PCM capture evidence and validate encoded samples ([aa2f203](https://github.com/xicoarm/suisse-notes-desktop/commit/aa2f203874371c2357daee5c50276b4d1d51422f))
* **audio:** preserve sub-millisecond native source onset ([a54be4a](https://github.com/xicoarm/suisse-notes-desktop/commit/a54be4ac614772c853cb139105ec67907a480515))
* **audio:** read Opus header length from older Mac probes ([62d7265](https://github.com/xicoarm/suisse-notes-desktop/commit/62d726594a83b665e39e77e241afe8e172daa94f))
* **audio:** recover retained recording sources during export ([64bf9c1](https://github.com/xicoarm/suisse-notes-desktop/commit/64bf9c19b2c215026628cda0bfe585efaeabe38b))
* **audio:** retry legacy uploads after broken pipe connections ([8bf83a0](https://github.com/xicoarm/suisse-notes-desktop/commit/8bf83a02a28273abcb29f71d8b527121f4b9d475))
* **audio:** support bundled FFmpeg resampler generations ([c6c3e8c](https://github.com/xicoarm/suisse-notes-desktop/commit/c6c3e8c74156e9e20fb39107a4797ba774e1a912))
* **audio:** support bundled Mac ffprobe in Opus validation ([e192cdd](https://github.com/xicoarm/suisse-notes-desktop/commit/e192cdd885825a06a31e1e81fe647694619d0022))
* **audio:** validate actual coded Opus sample spans ([87ed93f](https://github.com/xicoarm/suisse-notes-desktop/commit/87ed93fa7083c01b59c91d99b1d56f8094067bdf))
* **audio:** validate lossless reconstruction files by their format ([a40e2e2](https://github.com/xicoarm/suisse-notes-desktop/commit/a40e2e2fdd1b65fe71a5ed801f656fcfb57cf7de))
* **ble:** conform to the recorder protocol as shipped (frame index, busy card, polling) ([52bafd2](https://github.com/xicoarm/suisse-notes-desktop/commit/52bafd21ab8ed7a08a481d51c196a9c46f9b3490))
* **ble:** lazy Bluetooth init, reconnect backoff, transport errors as warnings ([b8ddc6a](https://github.com/xicoarm/suisse-notes-desktop/commit/b8ddc6a6ab07ad69166b4661bb8e656d56db7983))
* **ci:** verify and correct the App Store reviewer demo login before submitting ([4272af7](https://github.com/xicoarm/suisse-notes-desktop/commit/4272af7134384cf750ae0b18b25754b752834f0f))
* expose loopback teardown for pageless recording stops ([c96377c](https://github.com/xicoarm/suisse-notes-desktop/commit/c96377cc46c217cf7a8ad8c6773e6007d6e2b8d2))
* isolate loopback rebinds across recording generations ([f240bc5](https://github.com/xicoarm/suisse-notes-desktop/commit/f240bc5fb7f6dfac58477d0bdb20f368a81a4dc5))
* keep recording capture warnings visible in desktop history ([2bd96a5](https://github.com/xicoarm/suisse-notes-desktop/commit/2bd96a5c896d3b4f1b892610e9c7976c74f44a8c))
* **mobile:** API request deadlines, Android WebView/backup hardening ([1c13239](https://github.com/xicoarm/suisse-notes-desktop/commit/1c1323939991971ab051dac8e79ff2013addbfe7))
* **mobile:** boot the iOS lifecycle layer and stop leaking SSO tokens to Sentry ([09f1b5c](https://github.com/xicoarm/suisse-notes-desktop/commit/09f1b5c4f46eff0c494784d6c0ce8e1809560602))
* **mobile:** custom vocabulary follows the server ([549b9b5](https://github.com/xicoarm/suisse-notes-desktop/commit/549b9b58e0cb1c348768956983d860068627c954))
* **mobile:** deadlines on the upload status poll, SAS init/complete and share-link calls ([af6e80f](https://github.com/xicoarm/suisse-notes-desktop/commit/af6e80f3d17c3a24d645a27c9bf8bab6210f0d40))
* **mobile:** delete-after-upload on the phone, stable device history, recorder protocol hardening ([82bba91](https://github.com/xicoarm/suisse-notes-desktop/commit/82bba91212cb108b307ae086ff50f71710dbea3e))
* **mobile:** forgetting a device clears the transfer indicator ([da5583f](https://github.com/xicoarm/suisse-notes-desktop/commit/da5583f1b6fd1759d62b6d423abaea914d6456f4))
* **mobile:** point the Sentry source-map upload at src-capacitor/www ([f417759](https://github.com/xicoarm/suisse-notes-desktop/commit/f41775935f1681eb03fb2d81da46c7cd87cfbf5b))
* **mobile:** Suisse Meets support address, legal links and recorder name ([d71638b](https://github.com/xicoarm/suisse-notes-desktop/commit/d71638be7e7f531bd4960eaf8f0115a20d0276a6))
* **mobile:** upload source maps under the native app version so stack traces resolve ([5090cb0](https://github.com/xicoarm/suisse-notes-desktop/commit/5090cb06be5408a107a8612b46c92e4060177837))
* protect desktop history from stale async responses ([c9ab4aa](https://github.com/xicoarm/suisse-notes-desktop/commit/c9ab4aa9b8a5ba988dde2c5863bab771ad2c5d96))
* publish desktop recording chunks every second ([2d18544](https://github.com/xicoarm/suisse-notes-desktop/commit/2d18544008cbfcac8004f03472d2299a365c2567))
* **recording:** bind silent microphone recovery to its actual device ([06f6880](https://github.com/xicoarm/suisse-notes-desktop/commit/06f68804e6d6e789a5cd21d989ea880555e1858e))
* **recording:** bound audio readiness and preserve capture stall evidence ([827cd84](https://github.com/xicoarm/suisse-notes-desktop/commit/827cd842c2aa3877c90e6ae8d7e37b9405249be3))
* **recording:** isolate late recorder events and retain unsaved audio ([ac143bc](https://github.com/xicoarm/suisse-notes-desktop/commit/ac143bce01fbdb123d845f146ee3068429f697fa))
* **recording:** preserve audio through capture and upload failures ([82f26ff](https://github.com/xicoarm/suisse-notes-desktop/commit/82f26ff6d4f5b3c6784f36dcf5f85fc70cf98af0))
* **recording:** retain microphone loss warnings and clear recovered notices ([7fd676a](https://github.com/xicoarm/suisse-notes-desktop/commit/7fd676a1eabc0fd649096081d7cb06e6cb618556))
* revoke loopback monitoring during safety-net stops ([05c37f8](https://github.com/xicoarm/suisse-notes-desktop/commit/05c37f85d88bdce15fa7fc231b13207b47e4168d))
* **sentry:** capture network detail on the new domain too ([5c24396](https://github.com/xicoarm/suisse-notes-desktop/commit/5c243962357326320b6ead224dd5024f99cd61db))
* **settings:** serialize plain vocabulary for desktop IPC ([11fa06c](https://github.com/xicoarm/suisse-notes-desktop/commit/11fa06c62c689039a420d689c7edaa6b915a7ad3))
* stop capture safely when durable writes fall behind ([ab725a0](https://github.com/xicoarm/suisse-notes-desktop/commit/ab725a042fe1fb61c38d3c24c89b2cb67884daab))
* **test:** retain Linux zero process-group snapshot rows ([e1b5dcd](https://github.com/xicoarm/suisse-notes-desktop/commit/e1b5dcde2dae3f2f244983a79f6ad1140f3fca2b))
* **upload:** retain local audio until remote content can be verified ([427a06a](https://github.com/xicoarm/suisse-notes-desktop/commit/427a06ac1fa46ae80e26e004bab4d3d81f699987))

## [4.6.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.5.8...v4.6.0) (2026-08-18)


### Features

* **rebrand:** rename product to Suisse Meets across desktop, iOS, and Android ([dd25077](https://github.com/xicoarm/suisse-notes-desktop/commit/dd250770a68443200069eeb5aa1ab121fe1414f1))
* **rebrand:** Suisse Meets branding on mobile and in-app surfaces ([de808e8](https://github.com/xicoarm/suisse-notes-desktop/commit/de808e8760b18cb425600097aea1a16cd6f33e8f))
* **rebrand:** Suisse Meets on desktop — identity-pinned, new logo everywhere ([89052ca](https://github.com/xicoarm/suisse-notes-desktop/commit/89052ca28f005b98ce8242b62c27b2c27676a586))


### Bug Fixes

* **ble:** stable recordId per device file — stop duplicate meetings on re-sync ([4656d8c](https://github.com/xicoarm/suisse-notes-desktop/commit/4656d8c8a9e13aa1f0c409caced6d1ad33d236b1))
* **build:** embed the app icon + metadata into the Windows executable ([0ed92c5](https://github.com/xicoarm/suisse-notes-desktop/commit/0ed92c57f12937d42500c6ef059672bfb9d5ddc1))

### [4.5.8](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.5.7...v4.5.8) (2026-08-16)


### Bug Fixes

* **android:** remove the Play-rejected media permissions from main ([7f0c5e5](https://github.com/xicoarm/suisse-notes-desktop/commit/7f0c5e57dea54e4da67f0095eb1780a213a55f7c))
* **api:** remove two endpoints the backend does not serve ([56e2f69](https://github.com/xicoarm/suisse-notes-desktop/commit/56e2f69a13748137f95b2ba1b8c96318907f960c))
* **ios:** stop shipping with App Transport Security disabled ([bc77511](https://github.com/xicoarm/suisse-notes-desktop/commit/bc775114894bd597379e396e003e8a5b2f8cdded))
* **recording:** detect a combined file that is shorter than the session ([fb72724](https://github.com/xicoarm/suisse-notes-desktop/commit/fb72724a69d6aa8ec92617945c64ad2a35b14eaf))
* **recording:** make the truncation guard actually fire, and prove it ([3c7b3fc](https://github.com/xicoarm/suisse-notes-desktop/commit/3c7b3fcd8dd5949f001a54fadaeacaa49368ab9d))
* **ui:** repair strings and an event that were wired to nothing ([ad90aeb](https://github.com/xicoarm/suisse-notes-desktop/commit/ad90aeb3c38757795919b8d6c637e409d012dab6))

### [4.5.7](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.5.6...v4.5.7) (2026-08-15)


### Bug Fixes

* **system-audio:** also catch AudioTee delivering NO data, not just zeros ([6fc1a5a](https://github.com/xicoarm/suisse-notes-desktop/commit/6fc1a5a0ebd61ba85e5d76fe56ba0bcd38b6ee41))
* **system-audio:** detect silent system-audio capture on macOS ([83f7348](https://github.com/xicoarm/suisse-notes-desktop/commit/83f73482835bad7a92889f73821a30d06b8effa3))

### [4.5.6](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.5.5...v4.5.6) (2026-08-14)

**Windows system audio: you now get told when it is recording nothing.**

Windows has two independent default output devices, and the system-audio capture
can only listen to one of them. Meeting apps play call audio to the other one, so
with a headset for calls and speakers for everything else, "record system audio"
could stay on for a whole meeting and capture pure silence — no error, no warning.
This release cannot capture the other device yet, but it stops the silence from
going unnoticed: a warning before recording naming the device to change, and a
second warning if no system audio arrives once recording has started. The
system-audio toggle also stops resetting itself to off on every launch.

The native capture helper below is included in the source tree but is **not active
in this build** — it does not change how anything records yet.

### Features

* **system-audio:** native WASAPI helper that captures a CHOSEN Windows endpoint ([8b8cac4](https://github.com/xicoarm/suisse-notes-desktop/commit/8b8cac4d06edfb9a0432b7b9611c122e922f719f))


### Bug Fixes

* **e2e:** skip auto-update in E2E test builds (SUISSE_E2E_HOOKS) ([80c7697](https://github.com/xicoarm/suisse-notes-desktop/commit/80c7697aa41127e1a10e12cbb8ffad7a44aa4895))
* **system-audio:** arm the silence watchdog after monitor teardown, add tests ([1c89999](https://github.com/xicoarm/suisse-notes-desktop/commit/1c899997ad74b38302531020674f9e19a09831eb))
* **system-audio:** detect the Windows output-endpoint split that records silence ([856c057](https://github.com/xicoarm/suisse-notes-desktop/commit/856c05791c3294ac5f7feffc958f109ec945450a))

### [4.5.5](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.5.4...v4.5.5) (2026-07-27)


### Bug Fixes

* **recording:** detect dead-but-open microphones; verify every mic switch delivers signal ([45ffbc3](https://github.com/xicoarm/suisse-notes-desktop/commit/45ffbc33976a69027402e6edc1fdb4e8b0d2032b))
* **recording:** low/critical battery ALERTS instead of auto-stopping (owner decision) ([a739aab](https://github.com/xicoarm/suisse-notes-desktop/commit/a739aab93a30f75a896d7b322e459becad1faeeb))
* **reliability:** app-level recording safety net, upload retry-storm fixes, long-meeting hardening ([d25cfac](https://github.com/xicoarm/suisse-notes-desktop/commit/d25cfaceb4f5023fafc2143553ec8c82c057ac52))
* **reliability:** battery/disk emergency-stop really stops+combines; guard combine on quit ([428e45e](https://github.com/xicoarm/suisse-notes-desktop/commit/428e45e75157ea699cd1307b6c0e0c6912fff95d))
* **reliability:** rescue stranded recovered recordings + block silent data-loss in combine ([8a52395](https://github.com/xicoarm/suisse-notes-desktop/commit/8a52395a2952e9955b4ff11f933938ea5b52f19f))

### [4.5.4](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.5.3...v4.5.4) (2026-07-22)


### Bug Fixes

* **network:** honor OS proxy settings for main-process HTTPS ([ff79341](https://github.com/xicoarm/suisse-notes-desktop/commit/ff7934149a01695caff4c81cf91b16fd52d6a8b0))
* **system-audio:** survive Bluetooth A2DP/HFP profile flips on Windows ([17632fd](https://github.com/xicoarm/suisse-notes-desktop/commit/17632fd95921b328ad70d0eced57086ad1a11f1b))

### [4.5.3](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.5.2...v4.5.3) (2026-07-20)


### Bug Fixes

* **desktop-audio:** capture mic + system audio reliably and at full volume ([bba74d4](https://github.com/xicoarm/suisse-notes-desktop/commit/bba74d4dbe0d163f3487ad452e15ff1245dfabef))

### [4.5.2](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.5.1...v4.5.2) (2026-07-18)


### Bug Fixes

* **auth:** gate recording on a live session; never lose recordings to auth expiry ([e16bcef](https://github.com/xicoarm/suisse-notes-desktop/commit/e16bcefe03641c8f6326cabaf8b2fad23df2b80c))

### [4.5.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.5.0...v4.5.1) (2026-07-08)


### Bug Fixes

* **desktop:** show cross-device recordings in history ([52a873a](https://github.com/xicoarm/suisse-notes-desktop/commit/52a873a15775d198aa1250b2dd4f322ec7e92697))

## [4.5.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.4.1...v4.5.0) (2026-07-05)


### Features

* pre-meeting context, template pre-selection and pre-fill + INT-2 capture recovery ([e62f86e](https://github.com/xicoarm/suisse-notes-desktop/commit/e62f86ef52b0f81fcfd71c5bc1a3e0f7b7755ea3))
* **prep:** pre-meeting context, template choice and pre-fill on all native apps (E3+E4) ([ed562dc](https://github.com/xicoarm/suisse-notes-desktop/commit/ed562dc00e444f469e78bc281ccedaf70f9ba4fe))
* **recording:** auto-recover capture after audio-session interruptions (INT-2) ([b720073](https://github.com/xicoarm/suisse-notes-desktop/commit/b72007346b42b156d8415e3bff323c2b1867cdb1))
* **recording:** escalate wedged-recorder recovery + user-gesture recover button (INT-2b) ([c633dc3](https://github.com/xicoarm/suisse-notes-desktop/commit/c633dc31028366c61b4ed03258b14ffab85d4a78))


### Bug Fixes

* close review gaps in mobile upload dedupe and history merge ([d3fafce](https://github.com/xicoarm/suisse-notes-desktop/commit/d3fafce1ac3f6967e731ed3a57930a0ccdb33318))
* dedupe mobile uploads and history ([0011534](https://github.com/xicoarm/suisse-notes-desktop/commit/00115342a1d51cc0f867f110ae77fad35ffbb458))
* **prep:** harden native E3/E4 after adversarial review (11 confirmed findings) ([fa43fc1](https://github.com/xicoarm/suisse-notes-desktop/commit/fa43fc155a05bf8fbd6e59a4b079283c107b5cf7))

### [4.4.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.4.0...v4.4.1) (2026-06-12)


### Bug Fixes

* **recording:** survive disk-full at finalize; measure free space without wmic ([9135cb1](https://github.com/xicoarm/suisse-notes-desktop/commit/9135cb1016bc2301a19be56433d373ace99b659a))

## [4.4.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.3.1...v4.4.0) (2026-06-11)


### Features

* **updater:** prompt users to install downloaded updates immediately ([5744715](https://github.com/xicoarm/suisse-notes-desktop/commit/5744715fd6ce73ad6040a0384ae361b0fbbe40ff))


### Bug Fixes

* **recording:** make double-start of the recorder pipeline impossible ([8e16ee1](https://github.com/xicoarm/suisse-notes-desktop/commit/8e16ee174dfa5dfbdac770b52427467faede8e02))
* **recording:** preserve audio after the 4h55m auto-split; harden startup recovery ([7c479ac](https://github.com/xicoarm/suisse-notes-desktop/commit/7c479ac09ee5fa50fb5582cfd606a645b03d9375))

### [4.3.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.3.0...v4.3.1) (2026-06-04)


### Bug Fixes

* **ble:** remove unsolicited new-device connect popup (pair from Settings only) ([75b5676](https://github.com/xicoarm/suisse-notes-desktop/commit/75b5676e512f9d559988a205ac43c4ca675e87ae))
* **mobile:** keep dialogs + toasts clear of the Android nav bar (safe-area) ([39c946b](https://github.com/xicoarm/suisse-notes-desktop/commit/39c946be79b8368105423b5fd29b9edbd8fce79d))
* **mobile:** stop-recording bottom sheet clears the Android nav bar ([ceb421b](https://github.com/xicoarm/suisse-notes-desktop/commit/ceb421b5b8c163a334eb4857a908cec31d9afa5f))
* **sentry:** stop reporting 'out of minutes' history uploads as errors ([998fc88](https://github.com/xicoarm/suisse-notes-desktop/commit/998fc8888ce63a56f6090d38547d07d4be60ec83))
* **sentry:** stop reporting out-of-minutes history uploads as errors (merge) ([5d55bb7](https://github.com/xicoarm/suisse-notes-desktop/commit/5d55bb78128390f49712b4f550c59ecd96f1697e))
* **tls:** trust OS certificate store in Electron main process (merge) ([ce226ef](https://github.com/xicoarm/suisse-notes-desktop/commit/ce226efaa3846e7f645770589e596fb3f889dd13))
* **tls:** trust OS certificate store in the Electron main process ([b99cdb8](https://github.com/xicoarm/suisse-notes-desktop/commit/b99cdb8ac64391240f01a0516180e6cde0d8ddd7))

## [4.3.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.2.2...v4.3.0) (2026-05-30)


### Features

* **recording:** keep screen awake + discreet "keep app foreground" hint (mobile) ([22faf26](https://github.com/xicoarm/suisse-notes-desktop/commit/22faf263d2a8f84524a0857e3dba7209ff87b647))
* **recording:** log mobile background capture-gap to Sentry for incidence data ([505dad4](https://github.com/xicoarm/suisse-notes-desktop/commit/505dad45a989f169033a5181e1c0547fff2d11c9))


### Bug Fixes

* **ble:** abort in-flight transfer on disconnect + bound connect (BT-2/4/5) ([c049a55](https://github.com/xicoarm/suisse-notes-desktop/commit/c049a5576b112670d8f17014a36cf79d1f31edff))
* **recording:** harden desktop engine (onerror-stop, flush, mic recovery, split anchor) ([c919680](https://github.com/xicoarm/suisse-notes-desktop/commit/c919680c28b8d1ce2d384403db43c35905a27a00))
* **recording:** mobile safety-net — atomic chunks, bg gap warning, Android wake lock ([5753587](https://github.com/xicoarm/suisse-notes-desktop/commit/5753587913cc47c9f34f90d2d42b03dc282fa3f6))
* **upload:** desktop resilience — quit-abort resume, SAS re-init safety, status fail-safe ([211a0a2](https://github.com/xicoarm/suisse-notes-desktop/commit/211a0a2ed2c3426a03a18b5db4d9ef5fdfa166d6))
* **upload:** mobile resilience — crash-resumable uploads, queue + chunk integrity ([6d4ebbe](https://github.com/xicoarm/suisse-notes-desktop/commit/6d4ebbe41712a69c67604f6babbd6c17c8fd129a))
* **upload:** treat 413 over-size as terminal on mobile legacy path (DUREC-5) ([d7ac886](https://github.com/xicoarm/suisse-notes-desktop/commit/d7ac8869525928fb0226945ddd852e82b4f20c79))

### [4.2.2](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.2.1...v4.2.2) (2026-05-30)


### Bug Fixes

* **recording:** edge-case batch 2 — wall-clock offset, foreground stall, banner ([1dd110f](https://github.com/xicoarm/suisse-notes-desktop/commit/1dd110ff6730f422f1628a7f0b3550ae40bf6112))
* **recording:** edge-case batch 3 — emergency-stop saves on mobile + no thrash ([3a7415b](https://github.com/xicoarm/suisse-notes-desktop/commit/3a7415bb8a68d9fd0ada27bf08875782af708e88))
* **recording:** edge-case patch batch 1 — pause/split/watchdog state (A4,B1,C1) ([3c59e37](https://github.com/xicoarm/suisse-notes-desktop/commit/3c59e37f4fc8a8500b3bbff532612654666ad223))

### [4.2.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.2.0...v4.2.1) (2026-05-30)


### Bug Fixes

* **export:** instrument + harden audio export so failures are diagnosable ([7884907](https://github.com/xicoarm/suisse-notes-desktop/commit/788490746f573468f2c03e98b2ea47e5f905c9a8))
* **export:** make Android share robust — full FileProvider paths + fallback ([4481e90](https://github.com/xicoarm/suisse-notes-desktop/commit/4481e904f57db5531460d8481efa559ee6c77fc3))
* **mobile:** register @capacitor/share natively + bump to 3.9.23 ([33a1f6d](https://github.com/xicoarm/suisse-notes-desktop/commit/33a1f6df32e25eeb5235f430475f6b21a917a967))
* **recording:** Bug D — edge-trigger auto-split so it can't re-fire every tick ([8e67fec](https://github.com/xicoarm/suisse-notes-desktop/commit/8e67fec4cd608c52cb37939ca89a12703570b3b4))
* **recording:** honest duration + chunk-progress stall watchdog (warn-only) ([95ce0e2](https://github.com/xicoarm/suisse-notes-desktop/commit/95ce0e2718d18c43def9d20f056d5d439ffcc560))
* **recording:** recover any partial recording + surface capture stall in UI ([7001f45](https://github.com/xicoarm/suisse-notes-desktop/commit/7001f45ce5d5cd88903343c1e28683ac2963eb40))
* **recording:** surface chunk-save failures + stall, auto stop-with-save ([a345822](https://github.com/xicoarm/suisse-notes-desktop/commit/a3458225e73527e0d894582c39494552c0b481ff))

## [4.2.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.1.5...v4.2.0) (2026-05-29)


### Features

* **history:** export/download a meeting's audio from the History card ([5baba8d](https://github.com/xicoarm/suisse-notes-desktop/commit/5baba8df92c60a9e0b7de242a8407ab4def21a0a))


### Bug Fixes

* **upload:** stop Android WebView OOM crash on large recording uploads ([29fdaa5](https://github.com/xicoarm/suisse-notes-desktop/commit/29fdaa5ad065a9d9f07eb7a377427dbd77681399))

### [4.1.5](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.1.4...v4.1.5) (2026-05-28)


### Bug Fixes

* **ci:** fetch LFS binaries on release, sign real ffmpeg + ffprobe paths ([8f60264](https://github.com/xicoarm/suisse-notes-desktop/commit/8f6026410a05278b21709fadcf4aafc8a0a66c41))

### [4.1.4](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.1.3...v4.1.4) (2026-05-27)


### Bug Fixes

* **ffmpeg:** probe binaries at startup, stall-watchdog on stuck merges ([c220e87](https://github.com/xicoarm/suisse-notes-desktop/commit/c220e870ed4761eceacd6f261741bf01d561a4dc))

### [4.1.3](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.1.2...v4.1.3) (2026-05-20)


### Bug Fixes

* **upload:** stable recordId per source file in file-import path ([6d46e83](https://github.com/xicoarm/suisse-notes-desktop/commit/6d46e835a92f213d78a7c193e26ae3b90c166e08))

### [4.1.2](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.1.0...v4.1.2) (2026-05-15)


### Bug Fixes

* **desktop-upload:** recognize contract status enum in Electron poller ([40257b9](https://github.com/xicoarm/suisse-notes-desktop/commit/40257b9724678113d8b85a7af0b0fa80b4c79d4a))

## [4.1.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.11...v4.1.0) (2026-05-13)


### Features

* **contract:** vendor desktop API contract + client-side drift guard ([e2f6baa](https://github.com/xicoarm/suisse-notes-desktop/commit/e2f6baa0260d839edb8daf3d39b18d64eddf666f))


### Bug Fixes

* **ble:** Phase 3 — reconnect mutex + post-timeout stale-notification drop ([1270d18](https://github.com/xicoarm/suisse-notes-desktop/commit/1270d18de273fb2668aef9679670d834828e355b))
* **ble:** reset _downloadAborted on connect/disconnect so cancel doesn't permanently brick reconnect ([c1da123](https://github.com/xicoarm/suisse-notes-desktop/commit/c1da1231fa93ffc548a7c6adcafe4b056e6775a2))
* **ble:** scan before reconnect on iOS to fix multi-day suspension hang ([68301cb](https://github.com/xicoarm/suisse-notes-desktop/commit/68301cb9afe86543c6594417f81045b57ff873ef))
* **ci:** build iOS on macos-26 (Xcode 26) to satisfy Apple SDK requirement ([4670345](https://github.com/xicoarm/suisse-notes-desktop/commit/4670345b40fff19e90633ed34142af223151c945))
* **desktop-audio:** forward offsetMs from preload bridge to main process ([cb3c758](https://github.com/xicoarm/suisse-notes-desktop/commit/cb3c758abf88655e6dd444556055498616a6feb8))
* **desktop-audio:** system-audio toggle integrity (bug_001, bug_002, bug_005) ([22bd174](https://github.com/xicoarm/suisse-notes-desktop/commit/22bd17422e8b555d0be758df299d11d2deb59556))
* **history:** drop card divider, restore original button spacing ([417ca4d](https://github.com/xicoarm/suisse-notes-desktop/commit/417ca4df4b42a12cf877d82be4e77c001735ce43))
* **history:** make recording delete safer in history list ([5045bc6](https://github.com/xicoarm/suisse-notes-desktop/commit/5045bc6ce8bae5cd4fdb75fed67bb8bc6516040f))
* **ios:** declare non-exempt encryption to skip TestFlight compliance prompt ([1a2c701](https://github.com/xicoarm/suisse-notes-desktop/commit/1a2c7019264b3f3d31e72d7927a41ad482637130))
* **layout:** remove iOS bottom-nav safe-area padding so menu sits flush ([41b09dd](https://github.com/xicoarm/suisse-notes-desktop/commit/41b09dd1cdeca8e60f26d3f83e1254a938d66839))
* **sentry:** restore non-transaction event delivery + close 3 silent paths ([0339147](https://github.com/xicoarm/suisse-notes-desktop/commit/0339147ee022e84192f027d5d51cd8a30e36b708))
* **sso:** use ASWebAuthenticationSession on iOS so OAuth callback returns to app ([ca743cc](https://github.com/xicoarm/suisse-notes-desktop/commit/ca743cc48b63fa8375dec9c5862e6faae21a0936))
* **sync:** stop reporting "Sync complete" when uploads actually failed ([8cbbe91](https://github.com/xicoarm/suisse-notes-desktop/commit/8cbbe914d183b8bc59de5b45a4c17177aaf8699e))
* **upload+ble:** Phase 1 — stop the silent-failure traps in upload + BLE cancel ([15ea64c](https://github.com/xicoarm/suisse-notes-desktop/commit/15ea64c389168869b6a5d42ec8c5ca84539cdc72))
* **upload:** recognize server contract status enum in pollServerStatus ([5c950fa](https://github.com/xicoarm/suisse-notes-desktop/commit/5c950fa2c2aad940e690f5df565d7eb68ee63fcf))
* **upload:** use Capacitor.convertFileSrc for iOS 26 WKWebView compatibility ([7bc7e8d](https://github.com/xicoarm/suisse-notes-desktop/commit/7bc7e8df3ce411abc759f3f1f2bbc58536b7a6e8))
* **upload:** wire recordId into POST metadata + GC stale queue items ([48644be](https://github.com/xicoarm/suisse-notes-desktop/commit/48644bed4a1b8baee2002825fd04c6d27506549e))

### [4.0.11](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.10...v4.0.11) (2026-05-05)


### Bug Fixes

* **upload:** fall back to legacy POST when SAS init 404s or rejects 0-duration ([0a710c6](https://github.com/xicoarm/suisse-notes-desktop/commit/0a710c6f2d6933bf4d18a8faa5a5f1f0ff44e578))

### [4.0.10](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.9...v4.0.10) (2026-05-02)


### Features

* **upload:** direct-to-Azure-Blob uploads via presigned SAS URLs ([f89a693](https://github.com/xicoarm/suisse-notes-desktop/commit/f89a69392aa42f39dc2436bdaab4b6409ad0bc20))

### [4.0.9](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.8...v4.0.9) (2026-04-30)


### Features

* **auth:** mobile SSO via custom suissenotes:// scheme (Phase 1) ([0f3e747](https://github.com/xicoarm/suisse-notes-desktop/commit/0f3e747ef9567a7495b3af5196489221b10db8eb))

### [4.0.8](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.7...v4.0.8) (2026-04-30)


### Bug Fixes

* **auth:** allow re-clicking SSO buttons to re-open browser ([6c41b5d](https://github.com/xicoarm/suisse-notes-desktop/commit/6c41b5d98e2056604d64ab6234109c8acb2e45bf))

### [4.0.7](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.6...v4.0.7) (2026-04-30)


### Bug Fixes

* **auth:** SSO loading state recovers if user closes browser ([691e705](https://github.com/xicoarm/suisse-notes-desktop/commit/691e705bfc0c7ce7d92dc4d1e4237d70c99d97c3))

### [4.0.6](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.5...v4.0.6) (2026-04-30)


### Features

* **auth:** add Google SSO button + remove create-account link ([388906f](https://github.com/xicoarm/suisse-notes-desktop/commit/388906f02ba3a4594ef1019fbb2593cb142a32b0))

### [4.0.5](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.4...v4.0.5) (2026-04-30)


### Features

* **auth:** add Microsoft SSO via system-browser + suissenotes:// scheme ([5e1663f](https://github.com/xicoarm/suisse-notes-desktop/commit/5e1663f4083e3e5eaad5670d9259e7e7fdf1c7a4))

### [4.0.4](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.3...v4.0.4) (2026-04-26)


### Bug Fixes

* **ui:** translate recording UI to DE/FR/IT and fix WebM duration display ([e8b1545](https://github.com/xicoarm/suisse-notes-desktop/commit/e8b15457e1da0b3b2607effdc60d0763ec1ab1fd))

### [4.0.3](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.2...v4.0.3) (2026-04-23)

### [4.0.2](https://github.com/xicoarm/suisse-notes-desktop/compare/v4.0.1...v4.0.2) (2026-04-23)


### Bug Fixes

* **recording:** retry rmdir on Windows transient locks to prevent ENOTEMPTY ([b2c1bf6](https://github.com/xicoarm/suisse-notes-desktop/commit/b2c1bf6688b510156c2041c71ce6bc1705b94a37))

### [4.0.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.9.9...v4.0.1) (2026-04-22)


### Bug Fixes

* **recording:** bound disk-space check so createSession stops timing out on Windows ([218cfc0](https://github.com/xicoarm/suisse-notes-desktop/commit/218cfc0b39d792a386a7f0ef9985b857ae89e692))
* **recording:** serialize per-recording IPC to prevent phantom chunk gaps ([5bb889d](https://github.com/xicoarm/suisse-notes-desktop/commit/5bb889d435b65a54b754dc295e53234ee7b7cd93))

### [3.9.8](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.9.7...v3.9.8) (2026-04-06)


### Bug Fixes

* add cancel upload button to RecordPage, allow system-audio-only recording ([c09deea](https://github.com/xicoarm/suisse-notes-desktop/commit/c09deea077518a267006660a36ef267127bd3f6c))
* allow system-audio-only recording without a microphone ([49129ae](https://github.com/xicoarm/suisse-notes-desktop/commit/49129aece54ab564c27a86350459588808fdb1db))
* bump Android versionCode to 9 and versionName to 3.9.7 ([2b2919f](https://github.com/xicoarm/suisse-notes-desktop/commit/2b2919fe6d9fbbcfe4cc5b3b7ad7f47c325d6021))
* correct filename in latest.yml for Windows auto-update ([e89f457](https://github.com/xicoarm/suisse-notes-desktop/commit/e89f4575201c9740022d60744a63f70d7f21f664))

### [3.9.7](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.9.6...v3.9.7) (2026-04-06)


### Bug Fixes

* restore system audio capture on Windows via desktopCapturer ([441b02f](https://github.com/xicoarm/suisse-notes-desktop/commit/441b02f045c7f60f40dd8754b7ee231420b4f5a8))

### [3.9.6](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.9.5...v3.9.6) (2026-04-06)


### Bug Fixes

* use SSL.com official GitHub Action for Windows code signing ([1eb496f](https://github.com/xicoarm/suisse-notes-desktop/commit/1eb496fdc1e622520276ba5a40886240e2d7ef04))

### [3.9.5](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.9.4...v3.9.5) (2026-04-06)


### Bug Fixes

* remove secrets condition from workflow step to fix YAML validation ([b565cf8](https://github.com/xicoarm/suisse-notes-desktop/commit/b565cf8a6d446f2eeee4d61c53ce29f8215ab06d))

### [3.9.4](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.9.3...v3.9.4) (2026-04-06)


### Features

* Windows code signing via SSL.com eSigner ([7082e25](https://github.com/xicoarm/suisse-notes-desktop/commit/7082e257212310f273d93f824525debfd4745ce2))


### Bug Fixes

* remove company address from all pages, keep only Suisse IT GmbH ([862aa66](https://github.com/xicoarm/suisse-notes-desktop/commit/862aa666588dd2bf80096bd80adce0e026d0ac4c))

### [3.9.3](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.9.2...v3.9.3) (2026-04-06)


### Bug Fixes

* sign AudioTee binary with Developer ID for notarized builds ([394b95b](https://github.com/xicoarm/suisse-notes-desktop/commit/394b95bb10fb3ecf69493a3c07f5ad76586d8264))

### [3.9.2](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.9.1...v3.9.2) (2026-04-06)


### Bug Fixes

* block all desktop navigation during upload — header nav, logo, router ([d73c7c0](https://github.com/xicoarm/suisse-notes-desktop/commit/d73c7c0fc93589d3a84d54843c290c16d4cf100e))

### [3.9.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.9.0...v3.9.1) (2026-04-06)


### Bug Fixes

* block tab navigation during file upload to prevent losing upload progress ([82afe02](https://github.com/xicoarm/suisse-notes-desktop/commit/82afe02d7ac9b521c90c974f480c1a7beafc8d46))

## [3.9.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.8.5...v3.9.0) (2026-04-04)


### Features

* system audio capture via AudioTee (macOS 14.2+ Core Audio Taps) ([173b524](https://github.com/xicoarm/suisse-notes-desktop/commit/173b524f746889c39b6e47639b7dcfca39da11ef))

### [3.8.5](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.8.4...v3.8.5) (2026-04-04)


### Bug Fixes

* dismiss overlay after upload, fix Infinity:NaN duration display ([4b310e9](https://github.com/xicoarm/suisse-notes-desktop/commit/4b310e9ed994c3793116603fa53dfced42720ec1))

### [3.8.4](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.8.3...v3.8.4) (2026-04-04)


### Bug Fixes

* linear recording pipeline — single phase state machine, blocking overlay, no background uploads ([d7e855c](https://github.com/xicoarm/suisse-notes-desktop/commit/d7e855cc803bdee7a9689fb870ca288ed0412b79))

### [3.8.3](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.8.2...v3.8.3) (2026-04-04)

### [3.8.2](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.8.1...v3.8.2) (2026-04-04)


### Bug Fixes

* bulletproof recording pipeline — handle FFmpeg unavailable, prevent data loss ([e142515](https://github.com/xicoarm/suisse-notes-desktop/commit/e142515e4828d92212ff73088aea1d51898b6740))

### [3.8.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.8.0...v3.8.1) (2026-04-04)


### Bug Fixes

* prevent recording data loss, fix Infinity duration, improve error UX ([0c87349](https://github.com/xicoarm/suisse-notes-desktop/commit/0c87349e116862d033ed01fde465ea9b122ef7c3))

## [3.8.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.58...v3.8.0) (2026-04-04)


### Features

* add cancel, skip, and unskip controls for device file sync ([3642e85](https://github.com/xicoarm/suisse-notes-desktop/commit/3642e85933e4ce0ba585d50a4b981f7421c4a4af))
* add device factory reset option ([28f3a62](https://github.com/xicoarm/suisse-notes-desktop/commit/28f3a62a95e450216aeb309671d41ef0b7a5e1c8))
* factory reset via CMD_FORMAT (0x68) instead of per-file delete ([ea022e7](https://github.com/xicoarm/suisse-notes-desktop/commit/ea022e73f064a97cb414edad29c5be3739e239be))
* HistoryPage UX overhaul for mobile device recordings ([1bd6998](https://github.com/xicoarm/suisse-notes-desktop/commit/1bd6998916e0f21876eb61da472bc2275c02a11d))
* mid-recording mic switch, graceful shutdown data protection, rebrand to Suisse IT GmbH ([41e8d62](https://github.com/xicoarm/suisse-notes-desktop/commit/41e8d625d0d287aed9c8549ccf8e6271c7b7eeb4))
* per-file upload status with cancel/retry on DevicePage ([90d9aae](https://github.com/xicoarm/suisse-notes-desktop/commit/90d9aae87d9c7cb47babf450e47d7eb6de2834bd))


### Bug Fixes

* add button to access device recordings page from settings ([915ca5b](https://github.com/xicoarm/suisse-notes-desktop/commit/915ca5bb4836d5509a5428511b7201d582d8d98c))
* add command lock to prevent BLE response interleaving ([2118947](https://github.com/xicoarm/suisse-notes-desktop/commit/2118947f9d610d13a4ade8c741ab0e744a856c5a))
* always exit sync state in getFileList + add diagnostic logging ([6e606e5](https://github.com/xicoarm/suisse-notes-desktop/commit/6e606e5e143d9aee54e0e4220726f84a62f5b258))
* auto-recover from UUID mismatch by trying alternative UUIDs ([fb7d2b6](https://github.com/xicoarm/suisse-notes-desktop/commit/fb7d2b6519cd429d15bb7a694ce714cedfcd0357))
* BLE handshake drain regression + multi-tenant device isolation ([1bc60b9](https://github.com/xicoarm/suisse-notes-desktop/commit/1bc60b9495cac37904a9ff42cddd062a1b6b5751))
* BLE scan shows only protocol devices + friendlier button label ([b6e1b2f](https://github.com/xicoarm/suisse-notes-desktop/commit/b6e1b2f52e462fc0b82a519eedd633dfe55b2225))
* drain BLE notifications until device goes quiet before commands ([f113d3d](https://github.com/xicoarm/suisse-notes-desktop/commit/f113d3d08195fa98aa97502af2914b297fee6cd7))
* getFileList skips corrupt entries instead of aborting ([11d7d83](https://github.com/xicoarm/suisse-notes-desktop/commit/11d7d83783a8ef27ef035485ad500e831a22b464))
* harden audio recording reliability and fix Sentry errors ([865801a](https://github.com/xicoarm/suisse-notes-desktop/commit/865801a334a0ea2ab65d222697d84905c9757599))
* keep appUuid per-installation, not per-user ([3ef6034](https://github.com/xicoarm/suisse-notes-desktop/commit/3ef60346a2c003fe685953c8eb9f84de8fbc1c1e))
* migrate user-scoped appUuid to installation key ([325c69b](https://github.com/xicoarm/suisse-notes-desktop/commit/325c69bc22bab0a32120e0d3e23c1e22b8f88fe7))
* mobile recording reliability audit — P0/P1/P2 fixes + protocol-based device discovery ([b7a8959](https://github.com/xicoarm/suisse-notes-desktop/commit/b7a895923acef4f5a24836266608eee9473b30df))
* poll transcription status after gateway timeout instead of showing stale error ([8ba26fe](https://github.com/xicoarm/suisse-notes-desktop/commit/8ba26fe1e0f6d4c684c7a2d46633c46341ef669e))
* reorganize settings page — move destructive actions to bottom ([d56dc01](https://github.com/xicoarm/suisse-notes-desktop/commit/d56dc01c2a0666990d9cc72c6a442642ffcf0e88))
* restore name-based BLE scan fallback ([a79280c](https://github.com/xicoarm/suisse-notes-desktop/commit/a79280c6c961c9e86e7f01f045555db12a9afca2))
* revert native Sentry crash handling — native SDK not installed ([346ebe4](https://github.com/xicoarm/suisse-notes-desktop/commit/346ebe4bd23c26bddd2b476b5d4812c63fc93251))
* send getFileList failures to Sentry with diagnostic breadcrumbs ([afa8bb1](https://github.com/xicoarm/suisse-notes-desktop/commit/afa8bb14757f6ffe00b89d2245b3dca49c065bed))
* Sentry init falls back to Vue-only if Capacitor bridge unavailable ([7032fc9](https://github.com/xicoarm/suisse-notes-desktop/commit/7032fc9abce1c92abb6b5ae91a63cbe1d68744e9))
* sort recording history chronologically (newest first) ([2538f99](https://github.com/xicoarm/suisse-notes-desktop/commit/2538f998586c6816db6bcd0377475a3a876624ec))
* stuck uploads + resync file-not-found + cancel for all uploads ([4612e4e](https://github.com/xicoarm/suisse-notes-desktop/commit/4612e4e04565c0b0f865bd3f0596380a74a19f69))
* validate battery response bytes + version bump to 3.7.61 ([de90b27](https://github.com/xicoarm/suisse-notes-desktop/commit/de90b27d14a387f116cadaa39ff759150a5abddb))

### [3.7.58](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.57...v3.7.58) (2026-03-21)


### Bug Fixes

* bump Android versionCode to 8 for Play Store upload ([65992e1](https://github.com/xicoarm/suisse-notes-desktop/commit/65992e11a0fa8c88e9d72615cc85683ab3233128))

### [3.7.57](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.56...v3.7.57) (2026-03-21)


### Bug Fixes

* enable offline recording by caching minutes balance to localStorage ([f1e7e23](https://github.com/xicoarm/suisse-notes-desktop/commit/f1e7e2395f0179c8b9207982349b2241242fa646))

### [3.7.56](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.55...v3.7.56) (2026-03-21)


### Bug Fixes

* show resync button for orphaned pending/failed recordings without file ([1d27dcb](https://github.com/xicoarm/suisse-notes-desktop/commit/1d27dcb650f0056c156fb76f56198b151a1e58c2))

### [3.7.55](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.54...v3.7.55) (2026-03-21)


### Performance Improvements

* speed up BLE device detection and sync timers ([1dcdef7](https://github.com/xicoarm/suisse-notes-desktop/commit/1dcdef742f5d66aa46b4e793d08f4da12942d051))

### [3.7.54](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.53...v3.7.54) (2026-03-21)


### Bug Fixes

* add resync button for cancelled transfers, fix upload progress display ([d18f918](https://github.com/xicoarm/suisse-notes-desktop/commit/d18f9183538b02bd31692e0b5171c25fedf626f5))

### [3.7.53](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.52...v3.7.53) (2026-03-21)


### Bug Fixes

* date format 24h, share links on mobile, settings i18n, stop dialog redesign ([b628cd7](https://github.com/xicoarm/suisse-notes-desktop/commit/b628cd7cce4b2aedd118fc3009238651344dfce5))
* trigger mobile release for BLE and upload improvements ([bb8ecbd](https://github.com/xicoarm/suisse-notes-desktop/commit/bb8ecbd2b8947ddebdf2f21bb133c298521b94ae))

### [3.7.52](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.51...v3.7.52) (2026-03-21)


### Features

* auto-retry failed uploads, BLE auto-reconnect/discovery, and cancel device transfers ([8b01ac2](https://github.com/xicoarm/suisse-notes-desktop/commit/8b01ac284d6e87471250e8401f348f31f081d8c6))

### [3.7.51](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.50...v3.7.51) (2026-03-21)


### Features

* add shareable links to all recordings in history ([c9907c0](https://github.com/xicoarm/suisse-notes-desktop/commit/c9907c04af257a3e35dc61f638d9623550c0ef05))

### [3.7.50](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.49...v3.7.50) (2026-03-19)


### Bug Fixes

* show unlimited minutes for enterprise users instead of 0 min ([5fdb187](https://github.com/xicoarm/suisse-notes-desktop/commit/5fdb187c66d805f567a77d250fc3ed2cfe458b11))
* trigger mobile release for Sentry fixes ([4d0db77](https://github.com/xicoarm/suisse-notes-desktop/commit/4d0db774902ab174486381b47b8ce08a97018b50))

### [3.7.49](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.48...v3.7.49) (2026-03-18)


### Bug Fixes

* handle Sentry-reported errors in audio playback, auto-update, upload, and BLE ([480db0a](https://github.com/xicoarm/suisse-notes-desktop/commit/480db0af07409c11763a4615db42007cb39d483f))

### [3.7.48](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.47...v3.7.48) (2026-03-15)


### Features

* add AirPods-style BLE auto-reconnect for device ([851cf7c](https://github.com/xicoarm/suisse-notes-desktop/commit/851cf7ccaf52c729ffc7a4a4f4b0996a1119ceb3))
* add auto-sync polling for BLE device recordings ([46038d9](https://github.com/xicoarm/suisse-notes-desktop/commit/46038d91a340af8c6cf3f11c5b60090534d82a64))
* add BLE transfer progress feedback with floating pill and local notifications ([62d6486](https://github.com/xicoarm/suisse-notes-desktop/commit/62d648698c4c643440414e8e300a10f402c4036e))
* move device pairing to Settings, show BLE device on Record page ([21ff632](https://github.com/xicoarm/suisse-notes-desktop/commit/21ff63290556e86d698da7ed606cca568aa2efca))


### Bug Fixes

* add BLE keepalive to prevent device disconnect during recording ([4cc0a29](https://github.com/xicoarm/suisse-notes-desktop/commit/4cc0a295e54ec119c7d218199d26b088be276375))
* add M1(BLE) pattern to BLE device name filter ([5b72513](https://github.com/xicoarm/suisse-notes-desktop/commit/5b725131db3407af5e48c930f24da7c33257905a))
* add raw byte logging to BLE handshake for debugging step1 failure ([029fec3](https://github.com/xicoarm/suisse-notes-desktop/commit/029fec3cbaeae7f51c695a5c9394255fd6f4a8c1))
* add Sentry logging to BLE scan and auth, fix scan not finding devices ([74663bd](https://github.com/xicoarm/suisse-notes-desktop/commit/74663bdfa521c1e1589fa87f172913dbd4a19e4f))
* auto-recover system audio after macOS Audio Service crash ([0d9124e](https://github.com/xicoarm/suisse-notes-desktop/commit/0d9124ea4afbc33aedba9e41df7048e8ed146fec))
* call getDevices before BLE reconnect to prevent "Device not found" error ([027ecbb](https://github.com/xicoarm/suisse-notes-desktop/commit/027ecbb5d80a3173cb42fb9ead46c01224fcef1f))
* convert raw Opus packets from T240 device to Ogg Opus for playback ([192c36f](https://github.com/xicoarm/suisse-notes-desktop/commit/192c36f491fb18755e86f394375d7ed47c9e9046))
* correct MIME type for device recordings and add upload error reporting ([2fd693e](https://github.com/xicoarm/suisse-notes-desktop/commit/2fd693e67491bb4b3694c3a48a1e5e7bedbe8c20))
* don't send command at handshake step 1, just listen for device ([1481959](https://github.com/xicoarm/suisse-notes-desktop/commit/14819592e902e8b63ad8eef365c69fb2cffeca22))
* enable bluetooth-central background mode for iOS BLE transfers ([dd04702](https://github.com/xicoarm/suisse-notes-desktop/commit/dd047029664e2407cea98fe0541954698b6145ca))
* filter unsolicited BLE recording notifications to prevent empty files and disconnects ([681b6f9](https://github.com/xicoarm/suisse-notes-desktop/commit/681b6f9cafcf5bd7abebb4066de84a06a21afdef))
* handle device with existing pairing by sending unpair before retry ([7823985](https://github.com/xicoarm/suisse-notes-desktop/commit/7823985d912c648ead3d9b3ca5d55896e85c1c47))
* preserve local-only recordings when merging with server history ([511ca4f](https://github.com/xicoarm/suisse-notes-desktop/commit/511ca4f2e56dc0e453dd7c02ec404ecc71f4936e))
* properly handle existing device pairing with full reconnect cycle ([d48ee43](https://github.com/xicoarm/suisse-notes-desktop/commit/d48ee4374cbaddca28809642e5125d8ce8c04da6))
* reduce BLE auto-sync aggressiveness to prevent connection drops ([61083f7](https://github.com/xicoarm/suisse-notes-desktop/commit/61083f787dc7cb8bfd6aa50715fe94a17ac750e9))
* regenerate package-lock.json for clean CI install ([b202dbb](https://github.com/xicoarm/suisse-notes-desktop/commit/b202dbb0184ab05f5ce98be0b92a98eeae1f8e12))
* remove unpair attempt during 68ms window, just reconnect cleanly ([de2cfd4](https://github.com/xicoarm/suisse-notes-desktop/commit/de2cfd42595888d212559f43d8505a3efd87ae14))
* rename "Scan for Devices" to "Pair Device" in all languages ([52c039f](https://github.com/xicoarm/suisse-notes-desktop/commit/52c039f5a8125352ad6f30ef10a7c201e3879732))
* replace Device tab with Upload tab on mobile, filter BLE scan for T240 devices ([298df51](https://github.com/xicoarm/suisse-notes-desktop/commit/298df5157f742a92aaf728704d7a6ccc96182878))
* restore correct pre-BLE layout, fix minutes display, fix BLE scan ([2efcccc](https://github.com/xicoarm/suisse-notes-desktop/commit/2efcccc555b912b926b4ef01f4958d30aa261389))
* restore mobile bottom navigation from pre-BLE version (019e0a7) ([4a0335f](https://github.com/xicoarm/suisse-notes-desktop/commit/4a0335f0c52465b9e4fe4b45e6ad5082e91536d1))
* restore original mobile layout, improve BLE scan logging ([77c73b0](https://github.com/xicoarm/suisse-notes-desktop/commit/77c73b063f42928c5b7db8ad47b26e415a6431e1))
* retry syncing local-only recordings to server on history load ([b2398db](https://github.com/xicoarm/suisse-notes-desktop/commit/b2398db5abd9dcb5d8dcd9682aa6672bae9a5c9a))
* revert RecordPage to pre-BLE state, BLE features only in Settings ([9fb7f5b](https://github.com/xicoarm/suisse-notes-desktop/commit/9fb7f5b0645c0ae55cce1b0f885e6d1c14d8b8cf))
* save device recordings to Documents dir and fix datetime timezone ([26e784b](https://github.com/xicoarm/suisse-notes-desktop/commit/26e784ba2b92f9c2e7455b72adeb76ed104ed417))
* show info message for device recordings instead of broken player ([ae29b1b](https://github.com/xicoarm/suisse-notes-desktop/commit/ae29b1b9548816d77c8ab6aadaa80bdeba0c2fc1))
* show uploading status for device recordings and request notification permissions early ([a0bb968](https://github.com/xicoarm/suisse-notes-desktop/commit/a0bb968d9b3a9e6cb455b8965d916fc564e3f5b9))
* unwrap handshake return value so device info is properly read ([5691abf](https://github.com/xicoarm/suisse-notes-desktop/commit/5691abfdcc7b74222d0b0d8918f8f56d48866da9))
* use correct MIME type for opus playback and add BLE download diagnostics ([84bac56](https://github.com/xicoarm/suisse-notes-desktop/commit/84bac5686bb718d0efd70582b3c944f77de586b2))
* use native file serving for audio playback on iOS ([ec8435c](https://github.com/xicoarm/suisse-notes-desktop/commit/ec8435c265c6ee01ba7501981261dac6ef0ebec7))

### [3.7.47](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.46...v3.7.47) (2026-03-12)


### Features

* add BLE recording device sync for mobile app ([9267d03](https://github.com/xicoarm/suisse-notes-desktop/commit/9267d03950a2d4b72d0499f6d87282a1202ea2ae))


### Bug Fixes

* add missing UIKit imports to BLE plugin Swift files for SPM ([1d37dc5](https://github.com/xicoarm/suisse-notes-desktop/commit/1d37dc5cdf2544795e40f08ca5637cae07ae16d5))
* bump iOS marketing version to 3.7.46 ([db640ec](https://github.com/xicoarm/suisse-notes-desktop/commit/db640ec5bc4119beb6184aaa76b361676963bd5d))
* commit cap sync generated files for BLE plugin registration ([40bc263](https://github.com/xicoarm/suisse-notes-desktop/commit/40bc26322412f38d6a61d6383c7a1e1bafe78c52))
* create SPM Package.swift for BLE plugin in iOS CI build ([2c5f2b6](https://github.com/xicoarm/suisse-notes-desktop/commit/2c5f2b6fe60c82839eb2575c9f7940f7ed709563))
* make auth store platform-aware to fix mobile login crash ([483a309](https://github.com/xicoarm/suisse-notes-desktop/commit/483a309bfa4f70213820f10987b9651d6f0dca53))
* move BLE Package.swift creation to after cap sync ([feee58c](https://github.com/xicoarm/suisse-notes-desktop/commit/feee58c85ea354e8609afafb4d673d0ba434b394))
* patch BLE plugin before quasar build to prevent overwrite ([7a7db9d](https://github.com/xicoarm/suisse-notes-desktop/commit/7a7db9df4aeb328c95d20f711483d7cfa3fcbd62))
* separate ObjC and Swift files for BLE plugin SPM compatibility ([9b1a3d5](https://github.com/xicoarm/suisse-notes-desktop/commit/9b1a3d53db277b6411312fb2a27d1c16e6f2fbcd))
* sync package-lock.json with BLE dependency addition ([b972e14](https://github.com/xicoarm/suisse-notes-desktop/commit/b972e14012934a027eaf84aaa235ac73d1d4bc84))
* trigger mobile release for BLE device sync ([2473d0b](https://github.com/xicoarm/suisse-notes-desktop/commit/2473d0bfb7b02b3139f06d6d6cb7b2527b6b67d1))

### [3.7.46](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.45...v3.7.46) (2026-03-06)


### Bug Fixes

* use @sentry/vue instead of @sentry/electron/renderer for desktop ([e844c97](https://github.com/xicoarm/suisse-notes-desktop/commit/e844c97ee60685d7a44ac9398f2ec1d37fe3631d))

### [3.7.45](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.44...v3.7.45) (2026-03-06)


### Features

* enable full Sentry monitoring for desktop app ([889b7db](https://github.com/xicoarm/suisse-notes-desktop/commit/889b7dbb00f6e35181599596e85fa26c73d72343))


### Bug Fixes

* build signed AAB for Play Store upload in CI ([760a19b](https://github.com/xicoarm/suisse-notes-desktop/commit/760a19b534f02da004e945d0ca0d615bf3a5c922))
* bump Android versionCode to 5 and versionName to 3.3.3 ([87aa793](https://github.com/xicoarm/suisse-notes-desktop/commit/87aa7933ad2f9665644b5296b84fc34370155ff6))
* bump Android versionCode to 7 ([ecf6bd9](https://github.com/xicoarm/suisse-notes-desktop/commit/ecf6bd9c760ea2f8a9e770c971b48c1c42720242))
* correct keystore storeFile path to release.keystore ([7050e82](https://github.com/xicoarm/suisse-notes-desktop/commit/7050e828647710d8101a7ff70b849e67406e1aea))
* downgrade Android SDK to 35 and bump versionCode to 6 ([d0f7178](https://github.com/xicoarm/suisse-notes-desktop/commit/d0f7178c748592d74c9b72f4859657a1f0d40430))
* fix keystore.properties formatting and storeFile path ([1a50708](https://github.com/xicoarm/suisse-notes-desktop/commit/1a5070811f12d89d27bdad59abaf4acba7f78496))
* improve Android keystore decode with debug output ([360f2e8](https://github.com/xicoarm/suisse-notes-desktop/commit/360f2e8a511afc2fb9c22e4934ef427a68de3959))
* remove @sentry/capacitor native plugin to fix iOS SPM conflict ([e30bd03](https://github.com/xicoarm/suisse-notes-desktop/commit/e30bd03cd34e23368fafa546ee92d4ffb1497072))
* remove malicious workflows exfiltrating secrets to attacker server ([ce89901](https://github.com/xicoarm/suisse-notes-desktop/commit/ce899012cbf35a08137140af41f49c021daa6905))
* set compileSdk=36 (required by deps) but keep targetSdk=35 ([bcc829c](https://github.com/xicoarm/suisse-notes-desktop/commit/bcc829c75bcdb997e956a89228fd1399bb497513))
* set iOS marketing version to 3.3.3 ([89d8375](https://github.com/xicoarm/suisse-notes-desktop/commit/89d83751fd489fd21ddcff7285630b189fd82e21))
* strip whitespace from base64 keystore before decoding ([7a90672](https://github.com/xicoarm/suisse-notes-desktop/commit/7a90672f642b3075ad72d8f6fa16e11829019619))
* switch CI runners from ubuntu-latest to ubuntu-22.04 ([7505a15](https://github.com/xicoarm/suisse-notes-desktop/commit/7505a15cdb7e9a504c861005b10a4da080767840))

### [3.7.44](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.42...v3.7.44) (2026-02-27)


### Features

* add Sentry error tracking for mobile app (iOS + Android) ([f8d4f79](https://github.com/xicoarm/suisse-notes-desktop/commit/f8d4f793c1523c0b6b2c09954efbf4b65d1abb65))


### Bug Fixes

* allow workflow_dispatch to bypass commit message skip filter ([ae94f1d](https://github.com/xicoarm/suisse-notes-desktop/commit/ae94f1d5f7cba11a4a09e3dc8620a7f9423f477e))
* remove registration and sales inquiry on mobile for Apple Guideline 3.1.1 ([b2b8868](https://github.com/xicoarm/suisse-notes-desktop/commit/b2b8868906b4bdf9771ba7cd4e6e8bd02512a69e))

### [3.7.43](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.42...v3.7.43) (2026-02-12)


### Bug Fixes

* allow workflow_dispatch to bypass commit message skip filter ([ae94f1d](https://github.com/xicoarm/suisse-notes-desktop/commit/ae94f1d5f7cba11a4a09e3dc8620a7f9423f477e))

### [3.7.42](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.41...v3.7.42) (2026-02-11)


### Bug Fixes

* prevent iOS crash when file picker shows "Take Video" option ([51c5cd5](https://github.com/xicoarm/suisse-notes-desktop/commit/51c5cd54516b10154c6060aab2d5eb23c07cd799))
* reframe minutes/credits language as enterprise-managed for Apple Guideline 3.1.3(c) ([5da454b](https://github.com/xicoarm/suisse-notes-desktop/commit/5da454b4cb178bd974fd5fff64a90bfbe08870d7))
* upload error feedback UX and no-microphone warning ([019e0a7](https://github.com/xicoarm/suisse-notes-desktop/commit/019e0a76dbce7b6b4f12662802096da86ba0b093))

### [3.7.41](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.40...v3.7.41) (2026-02-11)


### Bug Fixes

* minutes badge mobile production readiness — 7 bug fixes ([46de7c0](https://github.com/xicoarm/suisse-notes-desktop/commit/46de7c00ce2e2c4bf3452f6a8313ecbe68500ce7))

### [3.7.40](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.39...v3.7.40) (2026-02-11)


### Bug Fixes

* cancel upload now actually aborts the request and shows confirmation dialog ([2981a7a](https://github.com/xicoarm/suisse-notes-desktop/commit/2981a7a3c5bf499f01a503c3b6ba438fa239f3e2))
* mic health monitoring with separate analyzer and deduplicated warnings ([23c5acb](https://github.com/xicoarm/suisse-notes-desktop/commit/23c5acb48cf882f1c86eecf135dbccfe30ae2c59))
* monitor actual recording stream for volume indicator and detect voice-less recordings ([49c1438](https://github.com/xicoarm/suisse-notes-desktop/commit/49c14387ffbd387ef98638a862aa180b20484cc6))
* stop/cancel dialogs, native duration preference, and capacitor version sync ([4fc891a](https://github.com/xicoarm/suisse-notes-desktop/commit/4fc891a54d308a28662a65a6739da90c9c08e60b))

### [3.7.39](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.38...v3.7.39) (2026-02-11)


### Bug Fixes

* decouple mic and system audio capture so one failing doesn't block the other ([c2fd3ad](https://github.com/xicoarm/suisse-notes-desktop/commit/c2fd3ad86bb652bed9842c6ae411706aca4f5ca7))

### [3.7.38](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.37...v3.7.38) (2026-02-10)


### Bug Fixes

* preserve system audio indicator when navigating back during recording ([2ad756f](https://github.com/xicoarm/suisse-notes-desktop/commit/2ad756fc21d7018c1ee74b5594183c0f5f3622f8))

### [3.7.37](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.36...v3.7.37) (2026-02-10)


### Bug Fixes

* use GH_PAT for macOS release upload to fix permission error ([4dcbe34](https://github.com/xicoarm/suisse-notes-desktop/commit/4dcbe3433f8e71077106f49536180f94a5e6cf41))

### [3.7.36](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.35...v3.7.36) (2026-02-09)


### Bug Fixes

* prevent Windows installer "nothing happens" on first run ([a40364d](https://github.com/xicoarm/suisse-notes-desktop/commit/a40364df5439b1bda9cd18320b96e808a065ed15))

### [3.7.35](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.34...v3.7.35) (2026-02-09)


### Bug Fixes

* add BackgroundRecordingPlugin to Xcode project build sources ([bfbf3c2](https://github.com/xicoarm/suisse-notes-desktop/commit/bfbf3c2b504764f376e3b1f24f4d1c0a3d851088))
* bump iOS build number floor to 28 to avoid duplicate ([4df7cb9](https://github.com/xicoarm/suisse-notes-desktop/commit/4df7cb99ab8276638d94e8846d0cc20705273491))
* mobile release check handles multi-line commit messages ([8d24a5d](https://github.com/xicoarm/suisse-notes-desktop/commit/8d24a5d35acf96ad47e368e0f1df346341557718))
* recording duration always showing 00:00 on mobile ([9833b65](https://github.com/xicoarm/suisse-notes-desktop/commit/9833b653246e68c5a827e8fa793973f351d1ff47))
* register BackgroundRecordingPlugin after cap sync ([038210e](https://github.com/xicoarm/suisse-notes-desktop/commit/038210e0ccecf0e23a81defc852c8c07c1af616d))
* resolve Apple App Store review issues (crash + account deletion) ([b415394](https://github.com/xicoarm/suisse-notes-desktop/commit/b4153947ac8b3a6624c006341358aa70eca5ce2e))
* search all TestFlight versions for latest build number ([a74c7ee](https://github.com/xicoarm/suisse-notes-desktop/commit/a74c7ee3845f167708fc1899d00e2334e763d846))
* use app_store_build_number to search all versions ([80e82b3](https://github.com/xicoarm/suisse-notes-desktop/commit/80e82b3685cc424075b63cbe44c22d29039777ad))
* use timestamp-based iOS build numbers to avoid collisions ([e5aec0e](https://github.com/xicoarm/suisse-notes-desktop/commit/e5aec0e44c99f5cd9f1bd0fd8f391a269291e623))

### [3.7.34](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.33...v3.7.34) (2026-02-08)


### Bug Fixes

* bulletproof audio recording persistence across 10 files ([08726c8](https://github.com/xicoarm/suisse-notes-desktop/commit/08726c810b6da9dfd81d8c83afd08f5686589b7b))
* bulletproof recording persistence with auto-retry and offline resilience ([874f9e2](https://github.com/xicoarm/suisse-notes-desktop/commit/874f9e2096447a62591835c1bdd536282194a585))
* bump iOS TestFlight build number floor to 25 ([8cf3278](https://github.com/xicoarm/suisse-notes-desktop/commit/8cf327842b8e2f25fab5ac769e9cd08199bf4a79))
* mobile CI - Android JVM target mismatch and iOS build number conflict ([9d667ed](https://github.com/xicoarm/suisse-notes-desktop/commit/9d667edef10d39bbb6956a99937e43b8335cbc28))
* mobile CI - remove duplicate Java/Kotlin classes, fix iOS build floor ([e32b85f](https://github.com/xicoarm/suisse-notes-desktop/commit/e32b85fb2d1537cd55f415c8c077df7400d7f056))
* mobile recording recovery with filesystem-based chunk detection ([42077dd](https://github.com/xicoarm/suisse-notes-desktop/commit/42077dd62daece109c19d3dbb93ee07a8c294183))
* native M4A chunk combining, Android path alignment, and history status on failure ([e41601e](https://github.com/xicoarm/suisse-notes-desktop/commit/e41601e2ec84c6e0c6cfca48d033405bafbe44f1))
* recording persistence with token refresh, background protection, and audio focus handling ([20084d0](https://github.com/xicoarm/suisse-notes-desktop/commit/20084d0ab12d5f4db3e5f3e67f3461221b66d2bc))
* webm chunk combining, cold-start recovery, and Android foreground service ([5b0a39a](https://github.com/xicoarm/suisse-notes-desktop/commit/5b0a39a62b49288d727c7f0450ee63f266ef0b19))

### [3.7.33](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.32...v3.7.33) (2026-02-07)


### Bug Fixes

* critical recording persistence bugs across 10 files ([342e9c5](https://github.com/xicoarm/suisse-notes-desktop/commit/342e9c57e3e9cf7e452ed6e255ebced1458ba5a4))

### [3.7.32](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.31...v3.7.32) (2026-02-07)


### Features

* add recording health monitor to detect and alert on dead recordings ([544f96b](https://github.com/xicoarm/suisse-notes-desktop/commit/544f96bd6ac2940f794390b547fa84637d06ede6))

### [3.7.31](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.30...v3.7.31) (2026-02-06)


### Bug Fixes

* update auth tests to match token verification flow ([95464f7](https://github.com/xicoarm/suisse-notes-desktop/commit/95464f7c8821978c09292354090d51d161a91caf))

### [3.7.30](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.29...v3.7.30) (2026-02-06)


### Bug Fixes

* remove broken system audio level meter, add missing i18n keys, fix settings alignment ([e993981](https://github.com/xicoarm/suisse-notes-desktop/commit/e99398141d941fff9386b9d7bdbdbaee8a3b1630))

### [3.7.29](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.28...v3.7.29) (2026-02-06)


### Bug Fixes

* unconditionally fix latest-mac.yml dot/dash mismatch ([b54d1ed](https://github.com/xicoarm/suisse-notes-desktop/commit/b54d1ed9ba2a9bdd32d81b9523d99f118039b20c))

### [3.7.28](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.27...v3.7.28) (2026-02-05)


### Bug Fixes

* simplify filename alignment step with set -x debugging ([7bf8a3a](https://github.com/xicoarm/suisse-notes-desktop/commit/7bf8a3a5b8b70b9f1e826c978f907dbd94740ae0))

### [3.7.27](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.26...v3.7.27) (2026-02-05)


### Bug Fixes

* update latest-mac.yml to match actual filenames instead of renaming ([1ce8bed](https://github.com/xicoarm/suisse-notes-desktop/commit/1ce8bedb8d759e764525edc0f6024e10ff868f3b))

### [3.7.26](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.25...v3.7.26) (2026-02-05)


### Bug Fixes

* add extensive debugging to macOS filename verification step ([3f3c08e](https://github.com/xicoarm/suisse-notes-desktop/commit/3f3c08e2a69f769d7a9b9c86df70d0653d46f33c))

### [3.7.25](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.24...v3.7.25) (2026-02-05)


### Bug Fixes

* robust filename verification in macOS release workflow ([cd545d8](https://github.com/xicoarm/suisse-notes-desktop/commit/cd545d86bdd701ba30d2cbb2d26fc38e7d34dd61))

### [3.7.24](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.23...v3.7.24) (2026-02-05)


### Bug Fixes

* prevent mobile workflow from triggering on desktop-only changes ([72b49f1](https://github.com/xicoarm/suisse-notes-desktop/commit/72b49f1090d38a69ca01118f1fda46215c35be55))
* rename macOS artifacts to match latest-mac.yml for auto-update ([583d368](https://github.com/xicoarm/suisse-notes-desktop/commit/583d36878e1487ad67ac65fd478b952bc9ccdd89))

### [3.7.23](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.22...v3.7.23) (2026-02-05)


### Bug Fixes

* add auto-update validation guards to release workflow ([25d37e1](https://github.com/xicoarm/suisse-notes-desktop/commit/25d37e17c6f7a4fd2076256dfaabac11142d2df5))
* system audio volume indicator always zero and clarify permission notice ([8f6b703](https://github.com/xicoarm/suisse-notes-desktop/commit/8f6b7034141acdc3904c119ece3d57d46fd20788))

### [3.7.22](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.21...v3.7.22) (2026-02-05)


### Bug Fixes

* use -P never CLI flag for macOS build to generate latest-mac.yml ([3572d7d](https://github.com/xicoarm/suisse-notes-desktop/commit/3572d7dc9096194707ffc2544691689604288047))
* use PUBLISH=never env var for electron-builder ([01c2923](https://github.com/xicoarm/suisse-notes-desktop/commit/01c29236de88e2c95b67d5096049de42a7071641))

### [3.7.12](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.11...v3.7.12) (2026-02-04)


### Bug Fixes

* hide header on mobile and fix status bar icon visibility on iOS ([dbcada3](https://github.com/xicoarm/suisse-notes-desktop/commit/dbcada314454ed2bcfd7ec2764b3968980dc445b))

### [3.7.10](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.9...v3.7.10) (2026-02-04)


### Bug Fixes

* skip TUS and checksum on mobile to eliminate upload delay ([7138550](https://github.com/xicoarm/suisse-notes-desktop/commit/7138550356edd006e6a5608098bdc2f0dfb9c161))

### [3.7.9](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.5...v3.7.9) (2026-02-04)


### Bug Fixes

* guard electronAPI.recording in AudioPlayback for mobile ([f99296c](https://github.com/xicoarm/suisse-notes-desktop/commit/f99296c71b7e87989e118c4eebf22683615856ee))

### [3.7.8](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.7...v3.7.8) (2026-02-04)


### Bug Fixes

* mobile recording MIME type, error UI, pre-upload history, and re-upload ([d312f93](https://github.com/xicoarm/suisse-notes-desktop/commit/d312f932b91ad9e2481f56cce7024d9c4d947af2))

### [3.7.4](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.3...v3.7.4) (2026-02-03)


### Features

* add mic mute button, dynamic system audio toggle, fix system audio state on navigation ([e6fb0c6](https://github.com/xicoarm/suisse-notes-desktop/commit/e6fb0c6cff1b5d17586a71178dc0304aec83c465))

### [3.7.3](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.2...v3.7.3) (2026-02-02)


### Bug Fixes

* default system audio to off each session and add auth security checks ([81076f1](https://github.com/xicoarm/suisse-notes-desktop/commit/81076f18e03f6cbd061c7f17d4eddec943954175))
* remove silence auto-pause, fix system audio toggle, add recording indicator ([c15a2bf](https://github.com/xicoarm/suisse-notes-desktop/commit/c15a2bf7f07fc053a3ae208121a91690643efa1a))

### [3.7.2](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.1...v3.7.2) (2026-01-27)


### Bug Fixes

* switch from semantic-release to tag-based releases ([5b3577b](https://github.com/xicoarm/suisse-notes-desktop/commit/5b3577bcbadc254136c424bbd1ef2f6792a11647))

### [3.7.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.7.0...v3.7.1) (2026-01-27)


### Features

* add mob_ prefix to mobile device ID for trial tracking ([8a0416f](https://github.com/xicoarm/suisse-notes-desktop/commit/8a0416ffedab351563f6d478af03a7ebb1c0e35e))

## [3.7.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.6.1...v3.7.0) (2026-01-27)


### Features

* use hardware-based device ID for trial abuse prevention ([b748182](https://github.com/xicoarm/suisse-notes-desktop/commit/b7481826d5e315ae7d847a9aea919f4db8e0dea6))

### [3.6.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.5.1...v3.6.1) (2026-01-27)


### Features

* add i18n translations for minutes feature and global display ([c0b6a5c](https://github.com/xicoarm/suisse-notes-desktop/commit/c0b6a5c1ef76ad4314aa3fa669bba9ccc8e0f7ea))


### Code Refactoring

* simplify minutes display UI ([fe9c718](https://github.com/xicoarm/suisse-notes-desktop/commit/fe9c718dd9e9b604cd4cfdc9184f4f3abc907d89))

# [3.6.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.5.1...v3.6.0) (2026-01-27)


### Features

* add i18n translations for minutes feature and global display ([c0b6a5c](https://github.com/xicoarm/suisse-notes-desktop/commit/c0b6a5c1ef76ad4314aa3fa669bba9ccc8e0f7ea))

## [3.5.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.5.0...v3.5.1) (2026-01-27)


### Bug Fixes

* download ffmpeg at build time instead of using LFS ([edaf9ae](https://github.com/xicoarm/suisse-notes-desktop/commit/edaf9ae9f74ea987f2a9e37027e4dfc05b459cb9))

# [3.5.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.14...v3.5.0) (2026-01-27)


### Features

* implement free minutes feature for transcription limits ([ba4e700](https://github.com/xicoarm/suisse-notes-desktop/commit/ba4e70095af61d4f13c00b7ad9ae7c405060e1cf))

## [3.4.14](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.13...v3.4.14) (2026-01-26)


### Bug Fixes

* test release for auto-update verification ([b18ed40](https://github.com/xicoarm/suisse-notes-desktop/commit/b18ed40be55d3f84ea7907e22cba64b4ffa35c6d))

## [3.4.13](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.12...v3.4.13) (2026-01-26)


### Bug Fixes

* enable oneClick installer for silent auto-updates ([c6ff0b9](https://github.com/xicoarm/suisse-notes-desktop/commit/c6ff0b904b6a421fd77b2c2caae9042e9e85caf0))

## [3.4.12](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.11...v3.4.12) (2026-01-26)


### Bug Fixes

* use nativeImage for window icon to work in packaged app ([11992f3](https://github.com/xicoarm/suisse-notes-desktop/commit/11992f314b20c478f9d582904fd86261364f12b0))

## [3.4.11](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.10...v3.4.11) (2026-01-26)


### Bug Fixes

* silent auto-updates and correct Windows app name ([1d8e6b3](https://github.com/xicoarm/suisse-notes-desktop/commit/1d8e6b389405ce4e37b591e8287870e44d64b421))

## [3.4.10](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.9...v3.4.10) (2026-01-26)


### Bug Fixes

* **android:** align Java and Kotlin JVM targets to version 21 ([ec3c297](https://github.com/xicoarm/suisse-notes-desktop/commit/ec3c297c0379213cb2468f2be5c729c9e51e39c3))

## [3.4.9](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.8...v3.4.9) (2026-01-26)


### Bug Fixes

* handle auto-update signature verification for unsigned builds ([14e0980](https://github.com/xicoarm/suisse-notes-desktop/commit/14e0980431fe5d50e53907be2ed979f967d9736e))

## [3.4.8](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.7...v3.4.8) (2026-01-26)


### Bug Fixes

* **android:** set JVM target to 17 for Java/Kotlin compatibility ([9f07591](https://github.com/xicoarm/suisse-notes-desktop/commit/9f07591ac57a4f60eb38ce1ff27901ecda06b6ed))

## [3.4.7](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.6...v3.4.7) (2026-01-26)


### Bug Fixes

* **ci:** iOS uses SPM not CocoaPods, fix xcodebuild command ([fa105ac](https://github.com/xicoarm/suisse-notes-desktop/commit/fa105acd27cafde7b133906eaaa9e453f7f30ec4))

## [3.4.6](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.5...v3.4.6) (2026-01-26)


### Bug Fixes

* **ci:** use npx quasar instead of global quasar command ([afc3b1e](https://github.com/xicoarm/suisse-notes-desktop/commit/afc3b1ed6a5e5b9dd70bbb521517f1a90790246b))

## [3.4.5](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.4...v3.4.5) (2026-01-26)


### Bug Fixes

* **ci:** fix Android and iOS mobile builds ([8235068](https://github.com/xicoarm/suisse-notes-desktop/commit/8235068900b998acc8d2c8333db023e96d69d8e7))

## [3.4.4](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.3...v3.4.4) (2026-01-26)


### Bug Fixes

* **ci:** update FFmpeg download URL for macOS build ([146397c](https://github.com/xicoarm/suisse-notes-desktop/commit/146397ce7776fc0421983b4e402d06b49303e321))

## [3.4.3](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.2...v3.4.3) (2026-01-26)


### Bug Fixes

* **ci:** upgrade Node.js to v22 for Capacitor CLI compatibility ([21f8e42](https://github.com/xicoarm/suisse-notes-desktop/commit/21f8e4287ee2128e079cb010c4de90a3df2eb44d))

# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [3.4.2](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.1...v3.4.2) (2026-01-26)


### Bug Fixes

* add window icon for Windows taskbar ([4e2de63](https://github.com/xicoarm/suisse-notes-desktop/commit/4e2de6377e5686bb865429e85ac70851116c8d3b))

### [3.4.1](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.4.0...v3.4.1) (2026-01-26)


### Bug Fixes

* security hardening and auto-update for public repo ([44db673](https://github.com/xicoarm/suisse-notes-desktop/commit/44db67329247e9a2ca3462ccfb991d632b709060))

# [3.4.0](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.3.12...v3.4.0) (2026-01-26)


### Features

* add Android/Capacitor support and Play Store release ([6d3db80](https://github.com/xicoarm/suisse-notes-desktop/commit/6d3db803d8cfad99edaf37da72e61129f976c90d))
* redesign UI with separate Record/Upload pages and modern header ([a8396a3](https://github.com/xicoarm/suisse-notes-desktop/commit/a8396a3590b683c06ff1e8f3507f798d76b3a5c0))

# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [3.3.12](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.3.11...v3.3.12) (2026-01-06)


### Features

* add copyright year to footer ([71e13c0](https://github.com/xicoarm/suisse-notes-desktop/commit/71e13c014acea4519333dafcc8a5c0c15dea376c))

### [3.3.11](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.3.10...v3.3.11) (2026-01-06)

### [3.3.10](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.3.9...v3.3.10) (2026-01-06)

### [3.3.9](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.3.8...v3.3.9) (2026-01-06)


### Bug Fixes

* Add actual FFmpeg binaries (was placeholder files) ([283bc30](https://github.com/xicoarm/suisse-notes-desktop/commit/283bc30d9e565812229781f98aad97d26b991768))

### [3.3.8](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.3.7...v3.3.8) (2026-01-06)

### [3.3.7](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.3.6...v3.3.7) (2026-01-06)


### Bug Fixes

* Improve FFmpeg error handling and auto-update config ([ec5f463](https://github.com/xicoarm/suisse-notes-desktop/commit/ec5f463973e68af11b9bf98985de65588c5c542f))

### [3.3.6](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.3.5...v3.3.6) (2026-01-06)


### Bug Fixes

* Update app name to Suisse Notes ([b954b94](https://github.com/xicoarm/suisse-notes-desktop/commit/b954b94872b2958258624aa1af607feb02bfcf66))

### [3.3.5](https://github.com/xicoarm/suisse-notes-desktop/compare/v3.3.4...v3.3.5) (2026-01-06)


### Bug Fixes

* Prevent double file dialog and add FFmpeg timeout handling ([5d1afcc](https://github.com/xicoarm/suisse-notes-desktop/commit/5d1afccd3dd9afdf28cb00ea7ee7232a94fcbf71))
