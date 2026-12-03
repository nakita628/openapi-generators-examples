import { os } from '@orpc/server'
import * as z from 'zod'
import { ListSecurityProfilePermissionsResponseSchema } from '../components'

export const getSecurityProfilesPermissionsInstanceIdSecurityProfileId = os
  .route({
    method: 'GET',
    path: '/security-profiles-permissions/{InstanceId}/{SecurityProfileId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists the permissions granted to a security profile.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SecurityProfileId: z.string(),
      InstanceId: z.string().min(1).max(100),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListSecurityProfilePermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
