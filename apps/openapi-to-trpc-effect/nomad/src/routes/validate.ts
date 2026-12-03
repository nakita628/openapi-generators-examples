import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JobSchema, JobValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  postValidateJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          idempotency_token: Schema.optionalKey(Schema.String),
          Job: Schema.optionalKey(JobSchema),
          Namespace: Schema.optionalKey(Schema.String),
          Region: Schema.optionalKey(Schema.String),
          SecretID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobValidateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
