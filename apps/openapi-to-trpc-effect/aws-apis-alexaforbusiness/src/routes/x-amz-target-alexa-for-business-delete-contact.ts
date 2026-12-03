import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteContactRequestSchema, DeleteContactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteContactRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteContact: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteContactRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
