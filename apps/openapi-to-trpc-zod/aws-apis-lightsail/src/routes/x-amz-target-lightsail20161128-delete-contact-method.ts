import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteContactMethodRequestSchema, DeleteContactMethodResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteContactMethodRouter = t.router({
  postXAmzTargetLightsail20161128DeleteContactMethod: t.procedure
    .input(DeleteContactMethodRequestSchema)
    .output(DeleteContactMethodResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
