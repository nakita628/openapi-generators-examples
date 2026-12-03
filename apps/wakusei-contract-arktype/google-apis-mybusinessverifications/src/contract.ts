import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CompleteVerificationResponseSchema,
  FetchVerificationOptionsResponseSchema,
  GenerateVerificationTokenResponseSchema,
  ListVerificationsResponseSchema,
  LocationSchema,
  ServiceBusinessContextSchema,
  VerificationTokenSchema,
  VerifyLocationResponseSchema,
  VoiceOfMerchantStateSchema,
} from './components'

export const contract = {
  postV1VerificationTokensGenerate: oc
    .route({
      method: 'POST',
      path: '/v1/verificationTokens:generate',
      tags: ['verificationTokens'],
      description:
        "Generates a token for the provided location data as a vetted [partner](https://support.google.com/business/answer/7674102). Throws PERMISSION_DENIED if the caller is not a vetted partner account. Throws FAILED_PRECONDITION if the caller's VettedStatus is INVALID.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'location?': LocationSchema,
      }),
    )
    .output(GenerateVerificationTokenResponseSchema),
  postV1LocationFetchVerificationOptions: oc
    .route({
      method: 'POST',
      path: '/v1/{location}:fetchVerificationOptions',
      tags: ['locations'],
      description:
        'Reports all eligible verification options for a location in a specific language.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        location: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'context?': ServiceBusinessContextSchema,
        'languageCode?': type('string').describe(
          'Required. The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
        ),
      }),
    )
    .output(FetchVerificationOptionsResponseSchema),
  getV1NameVoiceOfMerchantState: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/VoiceOfMerchantState',
      tags: ['locations'],
      description: 'Gets the VoiceOfMerchant state.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(VoiceOfMerchantStateSchema),
  postV1NameComplete: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:complete',
      tags: ['locations'],
      description:
        'Completes a `PENDING` verification. It is only necessary for non `AUTO` verification methods. `AUTO` verification request is instantly `VERIFIED` upon creation.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pin?': type('string').describe(
          'Required. PIN code received by the merchant to complete the verification.',
        ),
      }),
    )
    .output(CompleteVerificationResponseSchema),
  postV1NameVerify: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:verify',
      tags: ['locations'],
      description: 'Starts the verification process for a location.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'context?': ServiceBusinessContextSchema,
        'emailAddress?': type('string').describe(
          'Optional. The input for EMAIL method. Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
        ),
        'languageCode?': type('string').describe(
          'Optional. The BCP 47 language code representing the language that is to be used for the verification process.',
        ),
        'mailerContact?': type('string').describe(
          'Optional. The input for ADDRESS method. Contact name the mail should be sent to.',
        ),
        'method?': type(
          "'VERIFICATION_METHOD_UNSPECIFIED' | 'ADDRESS' | 'EMAIL' | 'PHONE_CALL' | 'SMS' | 'AUTO' | 'VETTED_PARTNER'",
        ).describe('Required. Verification method.'),
        'phoneNumber?': type('string').describe(
          'Optional. The input for PHONE_CALL/SMS method The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
        ),
        'token?': VerificationTokenSchema,
      }),
    )
    .output(VerifyLocationResponseSchema),
  getV1ParentVerifications: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/verifications',
      tags: ['locations'],
      description: 'List verifications of a location, ordered by create time.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListVerificationsResponseSchema),
}
