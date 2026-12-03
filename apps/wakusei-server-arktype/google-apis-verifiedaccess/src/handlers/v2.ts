import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChallengeSchema, VerifyChallengeResponseResultSchema } from '../components'

export const postV2ChallengeGenerate = os
  .route({
    method: 'POST',
    path: '/v2/challenge:generate',
    tags: ['challenge'],
    description: 'Generates a new challenge.',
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
    }),
  )
  .output(ChallengeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ChallengeVerify = os
  .route({
    method: 'POST',
    path: '/v2/challenge:verify',
    tags: ['challenge'],
    description: 'Verifies the challenge response.',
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
      'challengeResponse?': type('string').describe(
        'Required. The generated response to the challenge, the bytes representation of SignedData.',
      ),
      'expectedIdentity?': type('string').describe(
        "Optional. Service can optionally provide identity information about the device or user associated with the key. For an EMK, this value is the enrolled domain. For an EUK, this value is the user's email address. If present, this value will be checked against contents of the response, and verification will fail if there is no match.",
      ),
    }),
  )
  .output(VerifyChallengeResponseResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
