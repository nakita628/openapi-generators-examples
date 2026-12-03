import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTrustRequestSchema, UpdateTrustResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateTrustRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateTrust: t.procedure
    .input(UpdateTrustRequestSchema)
    .output(UpdateTrustResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
