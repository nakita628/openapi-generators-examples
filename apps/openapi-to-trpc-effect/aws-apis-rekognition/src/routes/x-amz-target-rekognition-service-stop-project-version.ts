import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopProjectVersionRequestSchema, StopProjectVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStopProjectVersionRouter = t.router({
  postXAmzTargetRekognitionServiceStopProjectVersion: t.procedure
    .input(Schema.toStandardSchemaV1(StopProjectVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(StopProjectVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
