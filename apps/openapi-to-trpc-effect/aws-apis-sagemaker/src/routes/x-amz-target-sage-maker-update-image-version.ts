import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateImageVersionRequestSchema, UpdateImageVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateImageVersionRouter = t.router({
  postXAmzTargetSageMakerUpdateImageVersion: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateImageVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateImageVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
