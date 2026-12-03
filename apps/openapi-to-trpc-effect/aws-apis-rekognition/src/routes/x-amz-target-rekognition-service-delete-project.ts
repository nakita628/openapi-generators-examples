import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteProjectRequestSchema, DeleteProjectResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteProjectRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteProject: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
