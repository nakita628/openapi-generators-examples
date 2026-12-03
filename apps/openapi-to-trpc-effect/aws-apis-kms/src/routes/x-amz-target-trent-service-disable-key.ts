import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDisableKeyRouter = t.router({
  postXAmzTargetTrentServiceDisableKey: t.procedure
    .input(Schema.toStandardSchemaV1(DisableKeyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
