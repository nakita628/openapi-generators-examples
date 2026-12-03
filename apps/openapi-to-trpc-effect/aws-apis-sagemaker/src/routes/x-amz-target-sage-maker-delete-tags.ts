import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTagsInputSchema, DeleteTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteTagsRouter = t.router({
  postXAmzTargetSageMakerDeleteTags: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTagsInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteTagsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
