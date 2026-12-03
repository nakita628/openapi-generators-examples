import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateProfileRequestSchema, CreateProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateProfile: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
