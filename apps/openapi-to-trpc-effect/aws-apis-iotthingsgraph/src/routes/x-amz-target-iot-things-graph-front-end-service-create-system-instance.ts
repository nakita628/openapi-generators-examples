import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateSystemInstanceRequestSchema,
  CreateSystemInstanceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstanceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstance: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSystemInstanceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSystemInstanceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
