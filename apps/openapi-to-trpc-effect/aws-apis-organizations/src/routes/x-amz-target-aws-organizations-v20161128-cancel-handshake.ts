import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelHandshakeRequestSchema, CancelHandshakeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CancelHandshakeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CancelHandshake: t.procedure
    .input(Schema.toStandardSchemaV1(CancelHandshakeRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelHandshakeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
