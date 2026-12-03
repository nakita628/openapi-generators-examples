import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(
      v.object({
        invitationKey: v.optional(v.string()),
        addonBetaInvitationKey: v.optional(v.string()),
        email: v.optional(v.string()),
        pass: v.optional(v.string()),
        url_next: v.optional(v.string()),
        terms: v.optional(v.string()),
        address: v.optional(v.string()),
        city: v.optional(v.string()),
        country: v.optional(v.string()),
        lang: v.optional(v.string()),
        name: v.optional(v.string()),
        password: v.string(),
        phone: v.optional(v.string()),
        zipcode: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdApplications: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGitInfo: t.procedure.input(v.object({ userId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
