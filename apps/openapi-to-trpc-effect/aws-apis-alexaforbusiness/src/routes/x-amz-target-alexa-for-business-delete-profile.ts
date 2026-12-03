import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteProfileRequestSchema, DeleteProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
