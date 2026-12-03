import { os } from '@orpc/server'
import * as z from 'zod'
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
      accessTuple: GoogleCloudPolicytroubleshooterV1AccessTupleSchema.exactOptional(),
    }),
  )
  .output(GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
