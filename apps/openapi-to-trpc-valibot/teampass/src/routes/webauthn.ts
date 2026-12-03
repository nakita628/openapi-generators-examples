import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.partial(
        v.object({ rp_id: v.string(), item_id: v.pipe(v.number(), v.integer(), v.minValue(1)) }),
      ),
    )
    .output(v.array(WebauthnCredentialSchema))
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
    .input(v.object({ id: v.pipe(v.number(), v.integer(), v.minValue(1)) }))
    .output(
      v.partial(
        v.object({
          error: v.boolean(),
          id: v.pipe(v.number(), v.integer()),
          item_id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
