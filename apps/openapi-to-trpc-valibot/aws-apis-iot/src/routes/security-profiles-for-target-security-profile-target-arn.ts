import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSecurityProfilesForTargetResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfilesForTargetSecurityProfileTargetArnRouter = t.router({
  getSecurityProfilesForTargetSecurityProfileTargetArn: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
        recursive: v.optional(v.boolean()),
        securityProfileTargetArn: v.string(),
      }),
    )
    .output(ListSecurityProfilesForTargetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
