import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CronJobRunSchema } from '../components'

const t = initTRPC.create()

export const cronJobsRouter = t.router({
  postCronJobsCronJobIdRuns: t.procedure
    .input(z.object({ cronJobId: z.string() }))
    .output(CronJobRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCronJobsCronJobIdRuns: t.procedure
    .input(z.object({ cronJobId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
