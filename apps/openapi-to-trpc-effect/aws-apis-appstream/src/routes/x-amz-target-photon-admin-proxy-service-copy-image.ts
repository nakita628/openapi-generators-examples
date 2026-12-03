import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CopyImageRequestSchema, CopyImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCopyImageRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCopyImage: t.procedure
    .input(Schema.toStandardSchemaV1(CopyImageRequestSchema))
    .output(Schema.toStandardSchemaV1(CopyImageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
