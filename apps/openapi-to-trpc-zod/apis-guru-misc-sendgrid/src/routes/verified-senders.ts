import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  VerifiedSenderRequestSchemaSchema,
  VerifiedSenderResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const verifiedSendersRouter = t.router({
  getVerifiedSenders: t.procedure
    .input(
      z.object({
        limit: z.number().exactOptional(),
        lastSeenID: z.number().exactOptional(),
        id: z.int().exactOptional(),
      }),
    )
    .output(z.object({ results: z.array(VerifiedSenderResponseSchemaSchema).exactOptional() }))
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
      z.object({
        results: z.object({
          hard_failures: z.array(z.string()),
          soft_failures: z.array(z.string()),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifiedSendersResendId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifiedSendersStepsCompleted: t.procedure
    .output(
      z.object({
        results: z
          .object({
            domain_verified: z.boolean().exactOptional(),
            sender_verified: z.boolean().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVerifiedSendersVerifyToken: t.procedure.input(z.object({ token: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteVerifiedSendersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVerifiedSendersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        address: z.string().max(100).exactOptional(),
        address2: z.string().max(100).exactOptional(),
        city: z.string().max(150).exactOptional(),
        country: z.string().max(100).exactOptional(),
        from_email: z.email().max(256),
        from_name: z.string().max(256).exactOptional(),
        nickname: z.string().max(100),
        reply_to: z.email().max(256),
        reply_to_name: z.string().max(256).exactOptional(),
        state: z.string().max(2).exactOptional(),
        zip: z.string().max(10).exactOptional(),
      }),
    )
    .output(VerifiedSenderResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
