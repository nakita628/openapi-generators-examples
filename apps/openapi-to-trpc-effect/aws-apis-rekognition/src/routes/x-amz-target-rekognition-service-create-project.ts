import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateProjectRequestSchema, CreateProjectResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateProjectRouter = t.router({
  postXAmzTargetRekognitionServiceCreateProject: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
