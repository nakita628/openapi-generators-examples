import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteDirectoryConfigRequestSchema,
  DeleteDirectoryConfigResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDirectoryConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDirectoryConfigResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
