import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetServiceLastAccessedDetailsRouter = t.router({
  getActionGetServiceLastAccessedDetails: t.procedure
    .input(
      v.object({
        JobId: v.pipe(v.string(), v.codePoints(36)),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        Marker: v.optional(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
        ),
        Action: v.literal('GetServiceLastAccessedDetails'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetServiceLastAccessedDetails: t.procedure
    .input(
      v.object({
        Action: v.literal('GetServiceLastAccessedDetails'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
