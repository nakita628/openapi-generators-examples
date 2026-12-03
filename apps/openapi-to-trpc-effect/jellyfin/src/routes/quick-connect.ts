import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QuickConnectResultSchema } from '../components'

const t = initTRPC.create()

export const QuickConnectRouter = t.router({
  postQuickConnectAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String,
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectConnect: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String })))
    .output(Schema.toStandardSchemaV1(QuickConnectResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectEnabled: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectInitiate: t.procedure
    .output(Schema.toStandardSchemaV1(QuickConnectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
