import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateApplicationRequestSchema, CreateApplicationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateApplicationRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateApplication: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateApplicationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
