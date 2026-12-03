import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const waitForTaskRouter = t.router({
  getWaitForTask: t.procedure
    .input(
      z.object({
        indexName: z.string(),
        taskID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GetTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
