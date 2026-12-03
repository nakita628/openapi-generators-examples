import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartProjectVersionRequestSchema, StartProjectVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartProjectVersionRouter = t.router({
  postXAmzTargetRekognitionServiceStartProjectVersion: t.procedure
    .input(Schema.toStandardSchemaV1(StartProjectVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartProjectVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
