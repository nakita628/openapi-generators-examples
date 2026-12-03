import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionGetSMSAttributesRouter = t.router({
  getActionGetSMSAttributes: t.procedure
    .input(
      z.object({
        attributes: z.array(StringSchema).exactOptional(),
        Action: z.literal('GetSMSAttributes'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSMSAttributes: t.procedure
    .input(z.object({ Action: z.literal('GetSMSAttributes'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
