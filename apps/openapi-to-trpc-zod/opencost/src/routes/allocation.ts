import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllocationResponseSchema } from '../components'

const t = initTRPC.create()

export const allocationRouter = t.router({
  getAllocation: t.procedure
    .input(
      z.object({
        window: z.string(),
        aggregate: z.string().exactOptional(),
        step: z.string().exactOptional(),
        accumulate: z.boolean().exactOptional(),
      }),
    )
    .output(AllocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
