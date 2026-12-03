import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  JobCreateDtoSchema,
  QueueCommandSchema,
  QueueNameSchema,
  QueueResponseLegacyDtoSchema,
  QueuesResponseLegacyDtoSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .output(Schema.toStandardSchemaV1(QueuesResponseLegacyDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure.input(Schema.toStandardSchemaV1(JobCreateDtoSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putJobsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: QueueNameSchema,
          command: QueueCommandSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Force the command execution (if applicable)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueueResponseLegacyDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
