import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableKeyRotationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDisableKeyRotationRouter = t.router({
  postXAmzTargetTrentServiceDisableKeyRotation: t.procedure
    .input(Schema.toStandardSchemaV1(DisableKeyRotationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
