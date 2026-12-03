import { initTRPC, TRPCError } from '@trpc/server'
import { ResetUserPasswordRequestSchema, ResetUserPasswordResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ResetUserPasswordRouter = t.router({
  postXAmzTargetDirectoryService20150416ResetUserPassword: t.procedure
    .input(ResetUserPasswordRequestSchema)
    .output(ResetUserPasswordResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
