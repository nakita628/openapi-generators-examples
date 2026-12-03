import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(
      z.object({
        invitationKey: z.string().exactOptional(),
        addonBetaInvitationKey: z.string().exactOptional(),
        email: z.string().exactOptional(),
        pass: z.string().exactOptional(),
        url_next: z.string().exactOptional(),
        terms: z.string().exactOptional(),
        address: z.string().exactOptional(),
        city: z.string().exactOptional(),
        country: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        name: z.string().exactOptional(),
        password: z.string(),
        phone: z.string().exactOptional(),
        zipcode: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdApplications: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGitInfo: t.procedure.input(z.object({ userId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
