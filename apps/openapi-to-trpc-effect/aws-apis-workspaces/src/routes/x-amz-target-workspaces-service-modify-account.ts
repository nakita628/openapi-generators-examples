import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyAccountRequestSchema, ModifyAccountResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyAccountRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyAccount: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(ModifyAccountResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
