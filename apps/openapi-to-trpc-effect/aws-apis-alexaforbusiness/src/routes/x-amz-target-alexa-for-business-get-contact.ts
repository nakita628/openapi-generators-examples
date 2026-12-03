import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetContactRequestSchema, GetContactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetContactRouter = t.router({
  postXAmzTargetAlexaForBusinessGetContact: t.procedure
    .input(Schema.toStandardSchemaV1(GetContactRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
