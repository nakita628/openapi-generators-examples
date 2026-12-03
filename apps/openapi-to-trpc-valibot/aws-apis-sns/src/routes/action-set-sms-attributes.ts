import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSMSAttributesRouter = t.router({
  getActionSetSMSAttributes: t.procedure
    .input(
      v.object({
        attributes: v.record(v.string(), StringSchema),
        Action: v.literal('SetSMSAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSMSAttributes: t.procedure
    .input(v.object({ Action: v.literal('SetSMSAttributes'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
