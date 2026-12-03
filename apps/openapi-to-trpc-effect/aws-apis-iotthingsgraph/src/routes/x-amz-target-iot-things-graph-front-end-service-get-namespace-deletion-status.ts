import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetNamespaceDeletionStatusRequestSchema,
  GetNamespaceDeletionStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatusRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetNamespaceDeletionStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetNamespaceDeletionStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
