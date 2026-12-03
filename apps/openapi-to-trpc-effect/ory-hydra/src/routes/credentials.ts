import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateVerifiableCredentialRequestBodySchema,
  VerifiableCredentialResponseSchema,
} from '../components'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  postCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVerifiableCredentialRequestBodySchema))
    .output(Schema.toStandardSchemaV1(VerifiableCredentialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
