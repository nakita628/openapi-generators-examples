import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeclineHandshakeRequestSchema, DeclineHandshakeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DeclineHandshakeRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DeclineHandshake: t.procedure
    .input(Schema.toStandardSchemaV1(DeclineHandshakeRequestSchema))
    .output(Schema.toStandardSchemaV1(DeclineHandshakeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
