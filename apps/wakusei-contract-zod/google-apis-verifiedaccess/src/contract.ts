import { oc } from '@orpc/contract'
import * as z from 'zod'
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
        challengeResponse: z
          .string()
          .meta({
            description:
              'Required. The generated response to the challenge, the bytes representation of SignedData.',
          })
          .exactOptional(),
        expectedIdentity: z
          .string()
          .meta({
            description:
              "Optional. Service can optionally provide identity information about the device or user associated with the key. For an EMK, this value is the enrolled domain. For an EUK, this value is the user's email address. If present, this value will be checked against contents of the response, and verification will fail if there is no match.",
          })
          .exactOptional(),
      }),
    )
    .output(VerifyChallengeResponseResultSchema),
}
