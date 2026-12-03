import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteProjectVersionRequestSchema,
  DeleteProjectVersionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteProjectVersionRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteProjectVersion: t.procedure
    .input(DeleteProjectVersionRequestSchema)
    .output(DeleteProjectVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
