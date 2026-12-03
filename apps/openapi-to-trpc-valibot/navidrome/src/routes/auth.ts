import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2000)), 100),
      }),
    )
    .output(GrantListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthGrantsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(64)) }))
    .mutation(() => {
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
