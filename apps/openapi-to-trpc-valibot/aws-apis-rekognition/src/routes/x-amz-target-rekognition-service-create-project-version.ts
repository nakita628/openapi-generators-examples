import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateProjectVersionRequestSchema,
  CreateProjectVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateProjectVersionRouter = t.router({
  postXAmzTargetRekognitionServiceCreateProjectVersion: t.procedure
    .input(CreateProjectVersionRequestSchema)
    .output(CreateProjectVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
