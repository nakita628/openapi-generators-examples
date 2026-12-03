import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CronJobRunSchema } from '../components'

const t = initTRPC.create()

export const cronJobsRouter = t.router({
  postCronJobsCronJobIdRuns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cronJobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CronJobRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCronJobsCronJobIdRuns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cronJobId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
