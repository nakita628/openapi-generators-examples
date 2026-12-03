import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutPermissionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsPutPermissionRouter = t.router({
  postXAmzTargetAWSEventsPutPermission: t.procedure
    .input(Schema.toStandardSchemaV1(PutPermissionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
