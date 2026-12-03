import { initTRPC, TRPCError } from '@trpc/server'
import { CreateProjectRequestSchema, CreateProjectResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateProjectRouter = t.router({
  postXAmzTargetRekognitionServiceCreateProject: t.procedure
    .input(CreateProjectRequestSchema)
    .output(CreateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
