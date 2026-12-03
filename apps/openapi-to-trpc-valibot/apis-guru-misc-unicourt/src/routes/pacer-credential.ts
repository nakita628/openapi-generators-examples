import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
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
    .input(v.object({ pacerUserId: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)) }))
    .output(PacerCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePacerCredentialPacerUserId: t.procedure
    .input(v.object({ pacerUserId: v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)) }))
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
