import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const OperationCancelJobActionCancelJobRouter = t.router({
  getOperationCancelJobActionCancelJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CancelJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          JobId: Schema.String.annotate({
            description: 'A unique identifier which refers to a particular job.',
          }),
          APIVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the version of the client tool.' }),
          ),
          Operation: Schema.Literal('CancelJob'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationCancelJobActionCancelJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CancelJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          Operation: Schema.Literal('CancelJob'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
