import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDomainRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteDomainRouter = t.router({
  postXAmzTargetSageMakerDeleteDomain: t.procedure.input(DeleteDomainRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
