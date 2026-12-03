import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const waitForAppTaskRouter = t.router({
  getWaitForAppTask: t.procedure
    .input(
      z.object({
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
