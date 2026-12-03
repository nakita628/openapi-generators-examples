import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicyDocumentTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionGetContextKeysForCustomPolicyRouter = t.router({
  getActionGetContextKeysForCustomPolicy: t.procedure
    .input(
      v.object({
        PolicyInputList: v.array(PolicyDocumentTypeSchema),
        Action: v.literal('GetContextKeysForCustomPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetContextKeysForCustomPolicy: t.procedure
    .input(
      v.object({
        Action: v.literal('GetContextKeysForCustomPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
