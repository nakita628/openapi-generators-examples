import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PolicyDocumentTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionGetContextKeysForCustomPolicyRouter = t.router({
  getActionGetContextKeysForCustomPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PolicyInputList: Schema.Array(PolicyDocumentTypeSchema),
          Action: Schema.Literal('GetContextKeysForCustomPolicy'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetContextKeysForCustomPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetContextKeysForCustomPolicy'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
