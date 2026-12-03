import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, BatchDeleteWorldsResponseSchema } from '../components'

const t = initTRPC.create()

export const batchDeleteWorldsRouter = t.router({
  postBatchDeleteWorlds: t.procedure
    .input(
      z.object({
        worlds: z
          .array(ArnSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
          }),
      }),
    )
    .output(BatchDeleteWorldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
