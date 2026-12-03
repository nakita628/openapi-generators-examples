import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateContactRequestSchema, UpdateContactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessUpdateContactRouter = t.router({
  postXAmzTargetAlexaForBusinessUpdateContact: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateContactRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
