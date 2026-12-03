import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IdentificationTokenGenerationRequestSchema,
  IdentificationTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const visitorIdentificationRouter = t.router({
  postVisitorIdentification202609TokensCreate: t.procedure
    .input(Schema.toStandardSchemaV1(IdentificationTokenGenerationRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentificationTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
