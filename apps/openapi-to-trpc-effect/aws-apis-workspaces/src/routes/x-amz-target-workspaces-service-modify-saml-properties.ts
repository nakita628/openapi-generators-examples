import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifySamlPropertiesRequestSchema, ModifySamlPropertiesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifySamlPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifySamlProperties: t.procedure
    .input(Schema.toStandardSchemaV1(ModifySamlPropertiesRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifySamlPropertiesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
