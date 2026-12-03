import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  APIKeyModelSchema,
  APIKeyRequestSchema,
  AuthModelSchema,
  ResetPasswordModelPostSchema,
  TokenModelBaseSchema,
  TokenReplyModelSchema,
  TokenRoleModelSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuth: t.procedure
    .input(AuthModelSchema)
    .output(TokenReplyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthApiKey: t.procedure.output(z.array(APIKeyModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthApiKey: t.procedure
    .input(APIKeyRequestSchema)
    .output(APIKeyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthApiKeyInboxInboxId: t.procedure
    .input(z.object({ inbox_id: z.string() }))
    .output(z.array(APIKeyModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthApiKeyInboxInboxId: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        active: z.boolean().meta({ description: 'Is the API Key active or not' }).exactOptional(),
        expire_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Expiration date' })
          .exactOptional(),
        roles: z
          .array(TokenRoleModelSchema)
          .meta({ description: 'Roles to grant to this token bearer' }),
        user: z.string().meta({ description: 'User to give to the bearer' }),
      }),
    )
    .output(APIKeyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthApiKeyKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(APIKeyModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthApiKeyKey: t.procedure.input(z.object({ key: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthApiKeyKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(APIKeyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthEphemeral: t.procedure.output(TokenReplyModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthGetJWT: t.procedure
    .input(TokenModelBaseSchema)
    .output(TokenReplyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthResetPassword: t.procedure.input(ResetPasswordModelPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthToken: t.procedure
    .input(TokenModelBaseSchema)
    .output(TokenReplyModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
