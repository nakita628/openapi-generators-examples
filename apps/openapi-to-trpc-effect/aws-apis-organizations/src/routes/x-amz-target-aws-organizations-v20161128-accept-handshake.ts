import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AcceptHandshakeRequestSchema, AcceptHandshakeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128AcceptHandshakeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128AcceptHandshake: t.procedure
    .input(Schema.toStandardSchemaV1(AcceptHandshakeRequestSchema))
    .output(Schema.toStandardSchemaV1(AcceptHandshakeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
