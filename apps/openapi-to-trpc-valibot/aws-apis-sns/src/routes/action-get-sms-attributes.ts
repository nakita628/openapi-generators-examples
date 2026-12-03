import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionGetSMSAttributesRouter = t.router({
  getActionGetSMSAttributes: t.procedure
    .input(
      v.object({
        attributes: v.optional(v.array(StringSchema)),
        Action: v.literal('GetSMSAttributes'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSMSAttributes: t.procedure
    .input(v.object({ Action: v.literal('GetSMSAttributes'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
