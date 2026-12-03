import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateKeyDescriptionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceUpdateKeyDescriptionRouter = t.router({
  postXAmzTargetTrentServiceUpdateKeyDescription: t.procedure
    .input(UpdateKeyDescriptionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
