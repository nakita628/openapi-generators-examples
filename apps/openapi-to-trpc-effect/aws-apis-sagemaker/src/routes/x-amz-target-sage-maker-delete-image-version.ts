import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteImageVersionRequestSchema, DeleteImageVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteImageVersionRouter = t.router({
  postXAmzTargetSageMakerDeleteImageVersion: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteImageVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteImageVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
