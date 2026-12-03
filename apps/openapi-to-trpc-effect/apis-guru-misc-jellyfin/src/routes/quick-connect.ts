import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QuickConnectResultSchema, QuickConnectStateSchema } from '../components'

const t = initTRPC.create()

export const QuickConnectRouter = t.router({
  postQuickConnectActivate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuickConnectAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ description: 'Quick connect code to authorize.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(QuickConnectStateSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectConnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secret: Schema.String.annotate({
            description: 'Secret previously returned from the Initiate endpoint.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuickConnectResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectDeauthorize: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectInitiate: t.procedure
    .output(Schema.toStandardSchemaV1(QuickConnectResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectStatus: t.procedure
    .output(Schema.toStandardSchemaV1(QuickConnectStateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
