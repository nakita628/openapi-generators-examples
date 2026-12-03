import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSpaceRequestSchema, CreateSpaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateSpaceRouter = t.router({
  postXAmzTargetSageMakerCreateSpace: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSpaceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSpaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
