import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSendDiagnosticInterruptRouter = t.router({
  getActionSendDiagnosticInterrupt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('SendDiagnosticInterrupt'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendDiagnosticInterrupt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SendDiagnosticInterrupt'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
