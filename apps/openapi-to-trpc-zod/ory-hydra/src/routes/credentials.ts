import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateVerifiableCredentialRequestBodySchema,
  VerifiableCredentialResponseSchema,
} from '../components'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  postCredentials: t.procedure
    .input(CreateVerifiableCredentialRequestBodySchema)
    .output(VerifiableCredentialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
