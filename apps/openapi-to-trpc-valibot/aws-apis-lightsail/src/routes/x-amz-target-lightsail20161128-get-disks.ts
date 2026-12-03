import { initTRPC, TRPCError } from '@trpc/server'
import { GetDisksRequestSchema, GetDisksResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDisksRouter = t.router({
  postXAmzTargetLightsail20161128GetDisks: t.procedure
    .input(GetDisksRequestSchema)
    .output(GetDisksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
