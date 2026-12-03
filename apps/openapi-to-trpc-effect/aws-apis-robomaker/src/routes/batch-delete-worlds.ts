import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ArnSchema, BatchDeleteWorldsResponseSchema } from '../components'

const t = initTRPC.create()

export const batchDeleteWorldsRouter = t.router({
  postBatchDeleteWorlds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          worlds: Schema.Array(ArnSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description:
                'A list of Amazon Resource Names (arns) that correspond to worlds to delete.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDeleteWorldsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
