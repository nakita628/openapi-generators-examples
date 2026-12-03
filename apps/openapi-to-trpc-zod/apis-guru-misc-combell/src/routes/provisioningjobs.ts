import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProvisioningJobInfoSchema } from '../components'

const t = initTRPC.create()

export const provisioningjobsRouter = t.router({
  getProvisioningjobsJobId: t.procedure
    .input(z.object({ job_id: z.uuid(), jobId: z.string() }))
    .output(ProvisioningJobInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
