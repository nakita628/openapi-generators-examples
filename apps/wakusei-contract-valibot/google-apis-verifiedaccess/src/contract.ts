import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ChallengeSchema, VerifyChallengeResponseResultSchema } from './components'

export const contract = {
  postV2ChallengeGenerate: oc
    .route({
      method: 'POST',
      path: '/v2/challenge:generate',
      tags: ['challenge'],
      description: 'Generates a new challenge.',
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
      }),
    )
    .output(ChallengeSchema),
  postV2ChallengeVerify: oc
    .route({
      method: 'POST',
      path: '/v2/challenge:verify',
      tags: ['challenge'],
      description: 'Verifies the challenge response.',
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
        challengeResponse: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The generated response to the challenge, the bytes representation of SignedData.',
            ),
          ),
        ),
        expectedIdentity: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. Service can optionally provide identity information about the device or user associated with the key. For an EMK, this value is the enrolled domain. For an EUK, this value is the user's email address. If present, this value will be checked against contents of the response, and verification will fail if there is no match.",
            ),
          ),
        ),
      }),
    )
    .output(VerifyChallengeResponseResultSchema),
}
