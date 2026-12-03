import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDomainEntryRequestSchema, DeleteDomainEntryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteDomainEntryRouter = t.router({
  postXAmzTargetLightsail20161128DeleteDomainEntry: t.procedure
    .input(DeleteDomainEntryRequestSchema)
    .output(DeleteDomainEntryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
