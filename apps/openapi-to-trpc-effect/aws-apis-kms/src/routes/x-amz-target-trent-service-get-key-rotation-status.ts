import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetKeyRotationStatusRequestSchema,
  GetKeyRotationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGetKeyRotationStatusRouter = t.router({
  postXAmzTargetTrentServiceGetKeyRotationStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetKeyRotationStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetKeyRotationStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
