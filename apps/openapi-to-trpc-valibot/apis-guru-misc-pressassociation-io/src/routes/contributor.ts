import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const contributorRouter = t.router({
  getContributor: t.procedure
    .input(
      v.object({
        updatedAfter: v.optional(
          v.pipe(v.string(), v.regex(/date-time/)),
          '2015-05-05T00:00:00.000Z',
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          100,
        ),
        aliases: v.optional(v.boolean(), true),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContributorContributorId: t.procedure
    .input(v.object({ contributorId: v.string(), aliases: v.optional(v.boolean(), true) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
