import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAppBlockRequestSchema, CreateAppBlockResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateAppBlockRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateAppBlock: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAppBlockRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAppBlockResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
