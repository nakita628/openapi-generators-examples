import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RevokeGrantRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceRevokeGrantRouter = t.router({
  postXAmzTargetTrentServiceRevokeGrant: t.procedure
    .input(Schema.toStandardSchemaV1(RevokeGrantRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
