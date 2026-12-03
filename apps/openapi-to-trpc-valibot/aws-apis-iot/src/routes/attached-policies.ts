import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAttachedPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const attachedPoliciesRouter = t.router({
  postAttachedPoliciesTarget: t.procedure
    .input(
      v.object({
        target: v.string(),
        recursive: v.optional(v.boolean()),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListAttachedPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
