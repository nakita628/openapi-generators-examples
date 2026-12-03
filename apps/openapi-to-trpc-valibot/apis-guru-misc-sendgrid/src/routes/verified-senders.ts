import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  VerifiedSenderRequestSchemaSchema,
  VerifiedSenderResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const verifiedSendersRouter = t.router({
  getVerifiedSenders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.number(),
          lastSeenID: v.number(),
          id: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.partial(v.object({ results: v.array(VerifiedSenderResponseSchemaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifiedSenders: t.procedure
    .input(VerifiedSenderRequestSchemaSchema)
    .output(VerifiedSenderResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifiedSendersDomains: t.procedure
    .output(
      v.object({
        results: v.object({
          hard_failures: v.array(v.string()),
          soft_failures: v.array(v.string()),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifiedSendersResendId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifiedSendersStepsCompleted: t.procedure
    .output(
      v.partial(
        v.object({
          results: v.partial(
            v.object({ domain_verified: v.boolean(), sender_verified: v.boolean() }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifiedSendersVerifyToken: t.procedure.input(v.object({ token: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteVerifiedSendersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVerifiedSendersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        address: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        address2: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        city: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
        country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        from_email: v.pipe(v.string(), v.email(), v.maxCodePoints(256)),
        from_name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
        nickname: v.pipe(v.string(), v.maxCodePoints(100)),
        reply_to: v.pipe(v.string(), v.email(), v.maxCodePoints(256)),
        reply_to_name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
        state: v.optional(v.pipe(v.string(), v.maxCodePoints(2))),
        zip: v.optional(v.pipe(v.string(), v.maxCodePoints(10))),
      }),
    )
    .output(VerifiedSenderResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
