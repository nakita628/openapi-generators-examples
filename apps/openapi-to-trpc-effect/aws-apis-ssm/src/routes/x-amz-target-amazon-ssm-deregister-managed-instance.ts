import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeregisterManagedInstanceRequestSchema,
  DeregisterManagedInstanceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeregisterManagedInstanceRouter = t.router({
  postXAmzTargetAmazonSSMDeregisterManagedInstance: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterManagedInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeregisterManagedInstanceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
