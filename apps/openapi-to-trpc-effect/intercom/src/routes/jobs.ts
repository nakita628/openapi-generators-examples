import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JobsSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsStatusJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(JobsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
