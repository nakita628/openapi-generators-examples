import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableKeyRotationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceEnableKeyRotationRouter = t.router({
  postXAmzTargetTrentServiceEnableKeyRotation: t.procedure
    .input(Schema.toStandardSchemaV1(EnableKeyRotationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
