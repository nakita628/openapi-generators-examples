import { initTRPC, TRPCError } from '@trpc/server'
import {
  UndeploySystemInstanceRequestSchema,
  UndeploySystemInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstance: t.procedure
    .input(UndeploySystemInstanceRequestSchema)
    .output(UndeploySystemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
