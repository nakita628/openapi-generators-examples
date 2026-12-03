import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicyDocumentTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionGetContextKeysForCustomPolicyRouter = t.router({
  getActionGetContextKeysForCustomPolicy: t.procedure
    .input(
      z.object({
        PolicyInputList: z.array(PolicyDocumentTypeSchema),
        Action: z.literal('GetContextKeysForCustomPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetContextKeysForCustomPolicy: t.procedure
    .input(
      z.object({
        Action: z.literal('GetContextKeysForCustomPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
