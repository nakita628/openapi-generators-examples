import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDomainEntryRequestSchema, CreateDomainEntryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDomainEntryRouter = t.router({
  postXAmzTargetLightsail20161128CreateDomainEntry: t.procedure
    .input(CreateDomainEntryRequestSchema)
    .output(CreateDomainEntryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
