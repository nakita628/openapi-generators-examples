import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ModifyClientPropertiesRequestSchema,
  ModifyClientPropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyClientPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyClientProperties: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyClientPropertiesRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyClientPropertiesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
