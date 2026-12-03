import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSpaceRequestSchema, UpdateSpaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateSpaceRouter = t.router({
  postXAmzTargetSageMakerUpdateSpace: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSpaceRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSpaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
