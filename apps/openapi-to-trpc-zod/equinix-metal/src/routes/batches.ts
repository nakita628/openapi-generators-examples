import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchSchema } from '../components'

const t = initTRPC.create()

export const batchesRouter = t.router({
  getBatchesId: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(BatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        remove_associated_instances: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
