import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const OperationUpdateJobActionUpdateJobRouter = t.router({
  getOperationUpdateJobActionUpdateJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('UpdateJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          JobId: Schema.String.annotate({
            description: 'A unique identifier which refers to a particular job.',
          }),
          Manifest: Schema.String.annotate({
            description: 'The UTF-8 encoded text of the manifest file.',
          }),
          JobType: Schema.Literals(['Import', 'Export']).annotate({
            description: 'Specifies whether the job to initiate is an import or export job.',
          }),
          ValidateOnly: Schema.Boolean.annotate({
            description:
              'Validate the manifest and parameter values in the request but do not actually create a job.',
          }),
          APIVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the version of the client tool.' }),
          ),
          Operation: Schema.Literal('UpdateJob'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationUpdateJobActionUpdateJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('UpdateJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          Operation: Schema.Literal('UpdateJob'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
