import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionSetSMSAttributesRouter = t.router({
  getActionSetSMSAttributes: t.procedure
    .input(
      z.object({
        attributes: z.record(z.string(), StringSchema),
        Action: z.literal('SetSMSAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetSMSAttributes: t.procedure
    .input(z.object({ Action: z.literal('SetSMSAttributes'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
