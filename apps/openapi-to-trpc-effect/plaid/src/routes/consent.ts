import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsentEventsGetRequestSchema, ConsentEventsGetResponseSchema } from '../components'

const t = initTRPC.create()

export const consentRouter = t.router({
  postConsentEventsGet: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentEventsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ConsentEventsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
