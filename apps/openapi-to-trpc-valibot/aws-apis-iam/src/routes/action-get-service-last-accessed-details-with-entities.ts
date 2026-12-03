import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetServiceLastAccessedDetailsWithEntitiesRouter = t.router({
  getActionGetServiceLastAccessedDetailsWithEntities: t.procedure
    .input(
      v.object({
        JobId: v.pipe(v.string(), v.codePoints(36)),
        ServiceNamespace: v.pipe(
          v.string(),
          v.regex(/[\w-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        Marker: v.optional(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
        ),
        Action: v.literal('GetServiceLastAccessedDetailsWithEntities'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetServiceLastAccessedDetailsWithEntities: t.procedure
    .input(
      v.object({
        Action: v.literal('GetServiceLastAccessedDetailsWithEntities'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
