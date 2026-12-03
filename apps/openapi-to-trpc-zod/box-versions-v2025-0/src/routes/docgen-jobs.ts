import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocGenJobSchema, DocGenJobsFullSchema } from '../components'

const t = initTRPC.create()

export const docgenJobsRouter = t.router({
  getDocgenJobsJobId: t.procedure
    .input(z.object({ job_id: z.string() }))
    .output(DocGenJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocgenJobs: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(DocGenJobsFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
