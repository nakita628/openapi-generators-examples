import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, BatchDeleteWorldsResponseSchema } from '../components'

const t = initTRPC.create()

export const batchDeleteWorldsRouter = t.router({
  postBatchDeleteWorlds: t.procedure
    .input(
      v.object({
        worlds: v.pipe(
          v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
          ),
        ),
      }),
    )
    .output(BatchDeleteWorldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
