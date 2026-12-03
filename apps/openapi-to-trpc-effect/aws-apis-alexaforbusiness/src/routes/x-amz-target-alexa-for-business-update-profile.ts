import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateProfileRequestSchema, UpdateProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateProfile: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
