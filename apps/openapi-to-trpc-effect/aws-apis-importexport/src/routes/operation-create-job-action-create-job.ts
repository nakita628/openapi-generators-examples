import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const OperationCreateJobActionCreateJobRouter = t.router({
  getOperationCreateJobActionCreateJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CreateJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          JobType: Schema.Literals(['Import', 'Export']).annotate({
            description: 'Specifies whether the job to initiate is an import or export job.',
          }),
          Manifest: Schema.String.annotate({
            description: 'The UTF-8 encoded text of the manifest file.',
          }),
          ManifestAddendum: Schema.optionalKey(
            Schema.String.annotate({ description: 'For internal use only.' }),
          ),
          ValidateOnly: Schema.Boolean.annotate({
            description:
              'Validate the manifest and parameter values in the request but do not actually create a job.',
          }),
          APIVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'Specifies the version of the client tool.' }),
          ),
          Operation: Schema.Literal('CreateJob'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationCreateJobActionCreateJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('CreateJob'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2010-06-01'),
          Signature: Schema.String,
          Operation: Schema.Literal('CreateJob'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
