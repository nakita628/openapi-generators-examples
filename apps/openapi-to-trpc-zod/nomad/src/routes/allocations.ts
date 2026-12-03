import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AllocationListStubSchema } from '../components'

const t = initTRPC.create()

export const allocationsRouter = t.router({
  getAllocations: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
        resources: z.boolean().exactOptional(),
        task_states: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(AllocationListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
