import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: LocationSchema.exactOptional(),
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
      z.object({
        location: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        context: ServiceBusinessContextSchema.exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'Required. The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.',
          })
          .exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pin: z
          .string()
          .meta({
            description:
              'Required. PIN code received by the merchant to complete the verification.',
          })
          .exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        context: ServiceBusinessContextSchema.exactOptional(),
        emailAddress: z
          .string()
          .meta({
            description:
              'Optional. The input for EMAIL method. Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.',
          })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({
            description:
              'Optional. The BCP 47 language code representing the language that is to be used for the verification process.',
          })
          .exactOptional(),
        mailerContact: z
          .string()
          .meta({
            description:
              'Optional. The input for ADDRESS method. Contact name the mail should be sent to.',
          })
          .exactOptional(),
        method: z
          .enum([
            'VERIFICATION_METHOD_UNSPECIFIED',
            'ADDRESS',
            'EMAIL',
            'PHONE_CALL',
            'SMS',
            'AUTO',
            'VETTED_PARTNER',
          ])
          .meta({ description: 'Required. Verification method.' })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              'Optional. The input for PHONE_CALL/SMS method The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.',
          })
          .exactOptional(),
        token: VerificationTokenSchema.exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListVerificationsResponseSchema),
}
