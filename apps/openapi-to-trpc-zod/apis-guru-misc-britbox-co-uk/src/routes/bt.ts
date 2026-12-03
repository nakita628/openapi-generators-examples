import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BtPlanListItemSchema, BtPlansSchema } from '../components'

const t = initTRPC.create()

export const btRouter = t.router({
  getBtPlanToken: t.procedure
    .input(z.object({ token: z.string(), lang: z.string().exactOptional() }))
    .output(BtPlanListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBtPlans: t.procedure
    .input(z.object({ lang: z.string().exactOptional() }))
    .output(BtPlansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBtTokenAssign: t.procedure
    .input(
      z.object({
        lang: z.string().exactOptional(),
        profileToken: z.string().meta({ description: 'The ITV profile token' }),
        token: z.string().meta({ description: 'The validated userToken.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBtTokenValidate: t.procedure
    .input(
      z.object({
        id: z.string(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
