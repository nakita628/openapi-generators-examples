import { initTRPC, TRPCError } from '@trpc/server'
import { CreateContactMethodRequestSchema, CreateContactMethodResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateContactMethodRouter = t.router({
  postXAmzTargetLightsail20161128CreateContactMethod: t.procedure
    .input(CreateContactMethodRequestSchema)
    .output(CreateContactMethodResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
