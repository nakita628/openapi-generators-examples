import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyCertificateBasedAuthPropertiesRequestSchema,
  ModifyCertificateBasedAuthPropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyCertificateBasedAuthProperties: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyCertificateBasedAuthPropertiesRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyCertificateBasedAuthPropertiesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
