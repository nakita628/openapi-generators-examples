import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDirectoryConfigRequestSchema,
  CreateDirectoryConfigResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfig: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDirectoryConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDirectoryConfigResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
