import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteSystemInstanceRequestSchema,
  DeleteSystemInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstance: t.procedure
    .input(DeleteSystemInstanceRequestSchema)
    .output(DeleteSystemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
