import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const waitForTaskRouter = t.router({
  getWaitForTask: t.procedure
    .input(
      v.object({
        indexName: v.string(),
        taskID: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(GetTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
