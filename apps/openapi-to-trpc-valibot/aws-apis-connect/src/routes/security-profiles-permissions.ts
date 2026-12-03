import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSecurityProfilePermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfilesPermissionsRouter = t.router({
  getSecurityProfilesPermissionsInstanceIdSecurityProfileId: t.procedure
    .input(
      v.object({
        SecurityProfileId: v.string(),
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListSecurityProfilePermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
