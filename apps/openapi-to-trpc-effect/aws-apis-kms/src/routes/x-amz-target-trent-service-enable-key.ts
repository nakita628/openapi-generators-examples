import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceEnableKeyRouter = t.router({
  postXAmzTargetTrentServiceEnableKey: t.procedure
    .input(Schema.toStandardSchemaV1(EnableKeyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
