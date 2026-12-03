import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTrustRequestSchema, CreateTrustResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateTrustRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateTrust: t.procedure
    .input(CreateTrustRequestSchema)
    .output(CreateTrustResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
