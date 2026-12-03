import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CronJobRunSchema } from '../components'

const t = initTRPC.create()

export const cronJobsRouter = t.router({
  postCronJobsCronJobIdRuns: t.procedure
    .input(v.object({ cronJobId: v.string() }))
    .output(CronJobRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCronJobsCronJobIdRuns: t.procedure
    .input(v.object({ cronJobId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
