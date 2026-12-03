import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleCloudPolicytroubleshooterV1AccessTupleSchema,
  GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema,
} from '../components'

export const postV1IamTroubleshoot = os
  .route({
    method: 'POST',
    path: '/v1/iam:troubleshoot',
    tags: ['iam'],
    description:
      'Checks whether a principal has a specific permission for a specific resource, and explains why the principal does or does not have that permission.',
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
      'accessTuple?': GoogleCloudPolicytroubleshooterV1AccessTupleSchema,
    }),
  )
  .output(GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
