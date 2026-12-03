import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PacerCredentialListResponseSchema,
  PacerCredentialRequestSchema,
  PacerCredentialSchema,
  SuccessSchema,
} from '../components'

const t = initTRPC.create()

export const pacerCredentialRouter = t.router({
  getPacerCredential: t.procedure
    .input(
      z.object({
        pageNumber: z
          .int()
          .min(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(PacerCredentialListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPacerCredential: t.procedure
    .input(PacerCredentialRequestSchema)
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCredentialPacerUserId: t.procedure
    .input(z.object({ pacerUserId: z.string().min(6).max(40) }))
    .output(PacerCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePacerCredentialPacerUserId: t.procedure
    .input(z.object({ pacerUserId: z.string().min(6).max(40) }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
