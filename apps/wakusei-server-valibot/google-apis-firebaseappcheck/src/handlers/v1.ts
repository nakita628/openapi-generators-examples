import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GoogleFirebaseAppcheckV1AppCheckTokenSchema,
  GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema,
  GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema,
  GoogleFirebaseAppcheckV1DebugTokenSchema,
  GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema,
  GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema,
  GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema,
  GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema,
  GoogleFirebaseAppcheckV1ListServicesResponseSchema,
  GoogleFirebaseAppcheckV1ServiceSchema,
  GoogleFirebaseAppcheckV1UpdateServiceRequestSchema,
  GoogleProtobufEmptySchema,
} from '../components'

export const postV1AppExchangeAppAttestAssertion = os
  .route({
    method: 'POST',
    path: '/v1/{app}:exchangeAppAttestAssertion',
    tags: ['projects'],
    description:
      'Accepts an App Attest assertion and an artifact previously obtained from ExchangeAppAttestAttestation and verifies those with Apple. If valid, returns an AppCheckToken.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      artifact: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The artifact returned by a previous call to ExchangeAppAttestAttestation.',
          ),
        ),
      ),
      assertion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The CBOR-encoded assertion returned by the client-side App Attest API.',
          ),
        ),
      ),
      challenge: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
          ),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1AppCheckTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppExchangeAppAttestAttestation = os
  .route({
    method: 'POST',
    path: '/v1/{app}:exchangeAppAttestAttestation',
    tags: ['projects'],
    description:
      "Accepts an App Attest CBOR attestation and verifies it with Apple using your preconfigured team and bundle IDs. If valid, returns an attestation artifact that can later be exchanged for an AppCheckToken using ExchangeAppAttestAssertion. For convenience and performance, this method's response object will also contain an AppCheckToken (if the verification is successful).",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      attestationStatement: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The App Attest statement returned by the client-side App Attest API. This is a base64url encoded CBOR object in the JSON response.',
          ),
        ),
      ),
      challenge: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. A one-time challenge returned by an immediately prior call to GenerateAppAttestChallenge.',
          ),
        ),
      ),
      keyId: v.optional(
        v.pipe(
          v.string(),
          v.description('Required. The key ID generated by App Attest for the client app.'),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1ExchangeAppAttestAttestationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppExchangeCustomToken = os
  .route({
    method: 'POST',
    path: '/v1/{app}:exchangeCustomToken',
    tags: ['projects'],
    description:
      "Validates a custom token signed using your project's Admin SDK service account credentials. If valid, returns an AppCheckToken.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      customToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Required. A custom token signed using your project's Admin SDK service account credentials.",
          ),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1AppCheckTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppExchangeDebugToken = os
  .route({
    method: 'POST',
    path: '/v1/{app}:exchangeDebugToken',
    tags: ['projects'],
    description:
      'Validates a debug token secret that you have previously created using CreateDebugToken. If valid, returns an AppCheckToken. Note that a restrictive quota is enforced on this method to prevent accidental exposure of the app to abuse.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      debugToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. A debug token secret. This string must match a debug token secret previously created using CreateDebugToken.',
          ),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1AppCheckTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppExchangeDeviceCheckToken = os
  .route({
    method: 'POST',
    path: '/v1/{app}:exchangeDeviceCheckToken',
    tags: ['projects'],
    description:
      'Accepts a [`device_token`](https://developer.apple.com/documentation/devicecheck/dcdevice) issued by DeviceCheck, and attempts to validate it with Apple. If valid, returns an AppCheckToken.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      deviceToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Required. The `device_token` as returned by Apple's client-side [DeviceCheck API](https://developer.apple.com/documentation/devicecheck/dcdevice). This is the base64 encoded `Data` (Swift) or `NSData` (ObjC) object.",
          ),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1AppCheckTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppExchangePlayIntegrityToken = os
  .route({
    method: 'POST',
    path: '/v1/{app}:exchangePlayIntegrityToken',
    tags: ['projects'],
    description:
      'Validates an [integrity verdict response token from Play Integrity](https://developer.android.com/google/play/integrity/verdict#decrypt-verify). If valid, returns an AppCheckToken.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      playIntegrityToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The [integrity verdict response token from Play Integrity](https://developer.android.com/google/play/integrity/verdict#decrypt-verify) issued to your app.',
          ),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1AppCheckTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppExchangeRecaptchaEnterpriseToken = os
  .route({
    method: 'POST',
    path: '/v1/{app}:exchangeRecaptchaEnterpriseToken',
    tags: ['projects'],
    description:
      'Validates a [reCAPTCHA Enterprise response token](https://cloud.google.com/recaptcha-enterprise/docs/create-assessment#retrieve_token). If valid, returns an AppCheckToken.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      recaptchaEnterpriseToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The reCAPTCHA token as returned by the [reCAPTCHA Enterprise JavaScript API](https://cloud.google.com/recaptcha-enterprise/docs/instrument-web-pages).',
          ),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1AppCheckTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppExchangeRecaptchaV3Token = os
  .route({
    method: 'POST',
    path: '/v1/{app}:exchangeRecaptchaV3Token',
    tags: ['projects'],
    description:
      'Validates a [reCAPTCHA v3 response token](https://developers.google.com/recaptcha/docs/v3). If valid, returns an AppCheckToken.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      recaptchaV3Token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The reCAPTCHA token as returned by the [reCAPTCHA v3 JavaScript API](https://developers.google.com/recaptcha/docs/v3).',
          ),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1AppCheckTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppExchangeSafetyNetToken = os
  .route({
    method: 'POST',
    path: '/v1/{app}:exchangeSafetyNetToken',
    tags: ['projects'],
    description:
      'Validates a [SafetyNet token](https://developer.android.com/training/safetynet/attestation#request-attestation-step). If valid, returns an AppCheckToken.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      safetyNetToken: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The [SafetyNet attestation response](https://developer.android.com/training/safetynet/attestation#request-attestation-step) issued to your app.',
          ),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1AppCheckTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppGenerateAppAttestChallenge = os
  .route({
    method: 'POST',
    path: '/v1/{app}:generateAppAttestChallenge',
    tags: ['projects'],
    description:
      'Generates a challenge that protects the integrity of an immediately following call to ExchangeAppAttestAttestation or ExchangeAppAttestAssertion. A challenge should not be reused for multiple calls.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleFirebaseAppcheckV1GenerateAppAttestChallengeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AppGeneratePlayIntegrityChallenge = os
  .route({
    method: 'POST',
    path: '/v1/{app}:generatePlayIntegrityChallenge',
    tags: ['projects'],
    description:
      'Generates a challenge that protects the integrity of an immediately following integrity verdict request to the Play Integrity API. The next call to ExchangePlayIntegrityToken using the resulting integrity token will verify the presence and validity of the challenge. A challenge should not be reused for multiple calls.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      app: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleFirebaseAppcheckV1GeneratePlayIntegrityChallengeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Gets the Service configuration for the specified service name.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleFirebaseAppcheckV1ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Deletes the specified DebugToken. A deleted debug token cannot be used to exchange for an App Check token. Use this method when you suspect the secret `token` has been compromised or when you no longer need the debug token.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Updates the specified Service configuration.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      updateMask: v.optional(v.string()),
      enforcementMode: v.optional(
        v.pipe(
          v.picklist(['OFF', 'UNENFORCED', 'ENFORCED']),
          v.description('Required. The App Check enforcement mode for this service.'),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAppsAppAttestConfigBatchGet = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/apps/-/appAttestConfig:batchGet',
    tags: ['projects'],
    description: 'Atomically gets the AppAttestConfigs for the specified list of apps.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      names: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1BatchGetAppAttestConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAppsDeviceCheckConfigBatchGet = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/apps/-/deviceCheckConfig:batchGet',
    tags: ['projects'],
    description:
      'Atomically gets the DeviceCheckConfigs for the specified list of apps. For security reasons, the `private_key` field is never populated in the response.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      names: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1BatchGetDeviceCheckConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAppsPlayIntegrityConfigBatchGet = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/apps/-/playIntegrityConfig:batchGet',
    tags: ['projects'],
    description: 'Atomically gets the PlayIntegrityConfigs for the specified list of apps.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      names: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1BatchGetPlayIntegrityConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAppsRecaptchaEnterpriseConfigBatchGet = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/apps/-/recaptchaEnterpriseConfig:batchGet',
    tags: ['projects'],
    description: 'Atomically gets the RecaptchaEnterpriseConfigs for the specified list of apps.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      names: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1BatchGetRecaptchaEnterpriseConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAppsRecaptchaV3ConfigBatchGet = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/apps/-/recaptchaV3Config:batchGet',
    tags: ['projects'],
    description:
      'Atomically gets the RecaptchaV3Configs for the specified list of apps. For security reasons, the `site_secret` field is never populated in the response.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      names: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1BatchGetRecaptchaV3ConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAppsSafetyNetConfigBatchGet = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/apps/-/safetyNetConfig:batchGet',
    tags: ['projects'],
    description: 'Atomically gets the SafetyNetConfigs for the specified list of apps.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      names: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1BatchGetSafetyNetConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentDebugTokens = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/debugTokens',
    tags: ['projects'],
    description:
      'Lists all DebugTokens for the specified app. For security reasons, the `token` field is never populated in the response.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(GoogleFirebaseAppcheckV1ListDebugTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentDebugTokens = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/debugTokens',
    tags: ['projects'],
    description:
      'Creates a new DebugToken for the specified app. For security reasons, after the creation operation completes, the `token` field cannot be updated or retrieved, but you can revoke the debug token using DeleteDebugToken. Each app can have a maximum of 20 debug tokens.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. A human readable display name used to identify this debug token.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. The relative resource name of the debug token, in the format: ``` projects/{project_number}/apps/{app_id}/debugTokens/{debug_token_id} ```',
          ),
        ),
      ),
      token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required. Input only. Immutable. The secret token itself. Must be provided during creation, and must be a UUID4, case insensitive. This field is immutable once set, and cannot be provided during an UpdateDebugToken request. You can, however, delete this debug token using DeleteDebugToken to revoke it. For security reasons, this field will never be populated in any response.',
          ),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1DebugTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentServices = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/services',
    tags: ['projects'],
    description:
      'Lists all Service configurations for the specified project. Only Services which were explicitly configured using UpdateService or BatchUpdateServices will be returned.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(GoogleFirebaseAppcheckV1ListServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentServicesBatchUpdate = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/services:batchUpdate',
    tags: ['projects'],
    description: 'Atomically updates the specified Service configurations.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      parent: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      requests: v.optional(
        v.pipe(
          v.array(GoogleFirebaseAppcheckV1UpdateServiceRequestSchema),
          v.description(
            'Required. The request messages specifying the Services to update. A maximum of 100 objects can be updated in a batch.',
          ),
        ),
      ),
      updateMask: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional. A comma-separated list of names of fields in the Services to update. Example: `display_name`. If the `update_mask` field is set in both this request and any of the UpdateServiceRequest messages, they must match or the entire batch fails and no updates will be committed.',
          ),
        ),
      ),
    }),
  )
  .output(GoogleFirebaseAppcheckV1BatchUpdateServicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
