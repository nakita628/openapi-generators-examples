import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LiabilitiesGetRequestSchema, LiabilitiesGetResponseSchema } from '../components'

const t = initTRPC.create()

export const liabilitiesRouter = t.router({
  postLiabilitiesGet: t.procedure
    .input(Schema.toStandardSchemaV1(LiabilitiesGetRequestSchema))
    .output(Schema.toStandardSchemaV1(LiabilitiesGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
