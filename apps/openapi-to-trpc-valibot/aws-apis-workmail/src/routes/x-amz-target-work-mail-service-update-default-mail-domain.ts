import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDefaultMailDomainRequestSchema,
  UpdateDefaultMailDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateDefaultMailDomainRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateDefaultMailDomain: t.procedure
    .input(UpdateDefaultMailDomainRequestSchema)
    .output(UpdateDefaultMailDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
