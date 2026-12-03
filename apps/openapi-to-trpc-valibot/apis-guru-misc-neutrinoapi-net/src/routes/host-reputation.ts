import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HostReputationResponseSchema } from '../components'

const t = initTRPC.create()

export const hostReputationRouter = t.router({
  getHostReputation: t.procedure
    .input(
      v.object({
        host: v.string(),
        'list-rating': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          3,
        ),
        zones: v.optional(v.string()),
      }),
    )
    .output(HostReputationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
