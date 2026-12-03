import { initTRPC, TRPCError } from '@trpc/server'
import { GrantAccessRequestSchema, GrantAccessResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218GrantAccessRouter = t.router({
  postXAmzTargetOpsWorks20130218GrantAccess: t.procedure
    .input(GrantAccessRequestSchema)
    .output(GrantAccessResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
