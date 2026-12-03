import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CredentialsRequestSchema,
  GrantCreatedSchema,
  GrantListSchema,
  LogoutResponseSchema,
  PasswordChangeRequestSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  getAuthGrants: t.procedure
    .input(
      z.object({
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(2000).default(100).exactOptional(),
      }),
    )
    .output(GrantListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGrantsId: t.procedure.input(z.object({ id: z.string().max(64) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthLogout: t.procedure.output(LogoutResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthLogin: t.procedure
    .input(CredentialsRequestSchema)
    .output(GrantCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthSetup: t.procedure
    .input(CredentialsRequestSchema)
    .output(GrantCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthPassword: t.procedure.input(PasswordChangeRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
