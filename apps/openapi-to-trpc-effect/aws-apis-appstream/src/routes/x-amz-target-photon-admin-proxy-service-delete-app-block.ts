import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAppBlockRequestSchema, DeleteAppBlockResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteAppBlockRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteAppBlock: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAppBlockRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAppBlockResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
