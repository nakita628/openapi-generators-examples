import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CopyProjectVersionRequestSchema, CopyProjectVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCopyProjectVersionRouter = t.router({
  postXAmzTargetRekognitionServiceCopyProjectVersion: t.procedure
    .input(Schema.toStandardSchemaV1(CopyProjectVersionRequestSchema))
    .output(Schema.toStandardSchemaV1(CopyProjectVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
