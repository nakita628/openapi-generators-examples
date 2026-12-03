import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeploySystemInstanceRequestSchema,
  DeploySystemInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstance: t.procedure
    .input(Schema.toStandardSchemaV1(DeploySystemInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeploySystemInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
