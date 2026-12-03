import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDirectoryConfigRequestSchema,
  UpdateDirectoryConfigResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfig: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDirectoryConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDirectoryConfigResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
