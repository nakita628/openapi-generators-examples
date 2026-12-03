import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CancelSimulationJobBatchResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelSimulationJobBatchRouter = t.router({
  postCancelSimulationJobBatch: t.procedure
    .input(
      z.object({
        batch: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The id of the batch to cancel.' }),
      }),
    )
    .output(CancelSimulationJobBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
