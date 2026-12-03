import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  WebauthnAssertBodySchema,
  WebauthnAssertionSchema,
  WebauthnCreateBodySchema,
  WebauthnCreatedCredentialSchema,
  WebauthnCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const webauthnRouter = t.router({
  postWebauthnCreate: t.procedure
    .input(WebauthnCreateBodySchema)
    .output(WebauthnCreatedCredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebauthnList: t.procedure
    .input(z.object({ rp_id: z.string().exactOptional(), item_id: z.int().min(1).exactOptional() }))
    .output(z.array(WebauthnCredentialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebauthnAssert: t.procedure
    .input(WebauthnAssertBodySchema)
    .output(WebauthnAssertionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebauthnDelete: t.procedure
    .input(z.object({ id: z.int().min(1) }))
    .output(
      z.object({
        error: z.boolean().exactOptional(),
        id: z.int().exactOptional(),
        item_id: z.int().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
