import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteSystemInstanceRequestSchema,
  DeleteSystemInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstanceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstance: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSystemInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSystemInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
