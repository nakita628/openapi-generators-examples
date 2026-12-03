import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UndeploySystemInstanceRequestSchema,
  UndeploySystemInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstanceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstance: t.procedure
    .input(Schema.toStandardSchemaV1(UndeploySystemInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(UndeploySystemInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
