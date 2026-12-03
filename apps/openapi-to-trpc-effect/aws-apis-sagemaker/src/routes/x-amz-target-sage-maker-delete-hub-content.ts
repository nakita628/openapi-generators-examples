import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteHubContentRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteHubContentRouter = t.router({
  postXAmzTargetSageMakerDeleteHubContent: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteHubContentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
