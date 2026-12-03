import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SessionTokenCreateRequestSchema, SessionTokenCreateResponseSchema } from '../components'

const t = initTRPC.create()

export const sessionRouter = t.router({
  postSessionTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(SessionTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SessionTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
