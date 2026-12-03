import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetProfileRequestSchema, GetProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessGetProfile: t.procedure
    .input(Schema.toStandardSchemaV1(GetProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(GetProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
