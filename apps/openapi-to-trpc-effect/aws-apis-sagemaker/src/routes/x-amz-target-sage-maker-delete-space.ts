import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSpaceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteSpaceRouter = t.router({
  postXAmzTargetSageMakerDeleteSpace: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSpaceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
