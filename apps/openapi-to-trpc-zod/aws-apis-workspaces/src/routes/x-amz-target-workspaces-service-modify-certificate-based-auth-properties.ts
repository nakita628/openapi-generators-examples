import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyCertificateBasedAuthPropertiesRequestSchema,
  ModifyCertificateBasedAuthPropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyCertificateBasedAuthProperties: t.procedure
    .input(ModifyCertificateBasedAuthPropertiesRequestSchema)
    .output(ModifyCertificateBasedAuthPropertiesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
