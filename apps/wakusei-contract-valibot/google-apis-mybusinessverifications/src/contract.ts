import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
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
        location: v.optional(LocationSchema),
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
      v.object({
        location: v.string(),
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
        context: v.optional(ServiceBusinessContextSchema),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
            ),
          ),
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
        pin: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. PIN code received by the merchant to complete the verification.',
            ),
          ),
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
        context: v.optional(ServiceBusinessContextSchema),
        emailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The input for EMAIL method. Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
            ),
          ),
        ),
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The BCP 47 language code representing the language that is to be used for the verification process.',
            ),
          ),
        ),
        mailerContact: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The input for ADDRESS method. Contact name the mail should be sent to.',
            ),
          ),
        ),
        method: v.optional(
          v.pipe(
            v.picklist([
              'VERIFICATION_METHOD_UNSPECIFIED',
              'ADDRESS',
              'EMAIL',
              'PHONE_CALL',
              'SMS',
              'AUTO',
              'VETTED_PARTNER',
            ]),
            v.description('Required. Verification method.'),
          ),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The input for PHONE_CALL/SMS method The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
            ),
          ),
        ),
        token: v.optional(VerificationTokenSchema),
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
    .output(ListVerificationsResponseSchema),
}
