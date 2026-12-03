import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateImageVersionRequestSchema, CreateImageVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateImageVersionRouter = t.router({
  postXAmzTargetSageMakerCreateImageVersion: t.procedure
    .input(Schema.toStandardSchemaV1(CreateImageVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateImageVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
