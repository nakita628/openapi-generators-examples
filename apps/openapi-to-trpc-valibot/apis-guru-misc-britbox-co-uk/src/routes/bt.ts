import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BtPlanListItemSchema, BtPlansSchema } from '../components'

const t = initTRPC.create()

export const btRouter = t.router({
  getBtPlanToken: t.procedure
    .input(v.object({ token: v.string(), lang: v.optional(v.string()) }))
    .output(BtPlanListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBtPlans: t.procedure
    .input(v.partial(v.object({ lang: v.string() })))
    .output(BtPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBtTokenAssign: t.procedure
    .input(
      v.object({
        lang: v.optional(v.string()),
        profileToken: v.pipe(v.string(), v.description('The ITV profile token')),
        token: v.pipe(v.string(), v.description('The validated userToken.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBtTokenValidate: t.procedure
    .input(
      v.object({
        id: v.string(),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
