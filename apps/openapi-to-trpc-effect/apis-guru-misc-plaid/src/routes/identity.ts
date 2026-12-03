import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IdentityGetRequestSchema,
  IdentityGetResponseSchema,
  IdentityMatchRequestSchema,
  IdentityMatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const identityRouter = t.router({
  postIdentityGet: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityGetRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityMatch: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityMatchRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityMatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
