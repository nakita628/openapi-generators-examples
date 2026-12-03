import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntityTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionGetAccountAuthorizationDetailsRouter = t.router({
  getActionGetAccountAuthorizationDetails: t.procedure
    .input(
      v.object({
        Filter: v.optional(v.array(EntityTypeSchema)),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        Marker: v.optional(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
        ),
        Action: v.literal('GetAccountAuthorizationDetails'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccountAuthorizationDetails: t.procedure
    .input(
      v.object({
        MaxItems: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('GetAccountAuthorizationDetails'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
