import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeploySystemInstanceRequestSchema,
  DeploySystemInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstanceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstance: t.procedure
    .input(DeploySystemInstanceRequestSchema)
    .output(DeploySystemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
