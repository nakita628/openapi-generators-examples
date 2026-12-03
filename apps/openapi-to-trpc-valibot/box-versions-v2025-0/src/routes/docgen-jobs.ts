import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocGenJobSchema, DocGenJobsFullSchema } from '../components'

const t = initTRPC.create()

export const docgenJobsRouter = t.router({
  getDocgenJobsJobId: t.procedure
    .input(v.object({ job_id: v.string() }))
    .output(DocGenJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocgenJobs: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    )
    .output(DocGenJobsFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
