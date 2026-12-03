import { initTRPC, TRPCError } from '@trpc/server'
import { CopyProjectVersionRequestSchema, CopyProjectVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCopyProjectVersionRouter = t.router({
  postXAmzTargetRekognitionServiceCopyProjectVersion: t.procedure
    .input(CopyProjectVersionRequestSchema)
    .output(CopyProjectVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
