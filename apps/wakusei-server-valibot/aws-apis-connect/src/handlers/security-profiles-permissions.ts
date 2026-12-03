import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      SecurityProfileId: v.string(),
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListSecurityProfilePermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
