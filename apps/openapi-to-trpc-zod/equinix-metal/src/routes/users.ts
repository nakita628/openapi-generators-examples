import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmailInputSchema, UserListSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        page: z.int32().min(1).max(100000).default(1).exactOptional(),
        per_page: z.int32().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
        avatar: z.file().exactOptional(),
        company_name: z.string().exactOptional(),
        company_url: z.string().exactOptional(),
        customdata: z.object({}).exactOptional(),
        emails: z.array(EmailInputSchema),
        first_name: z.string(),
        last_name: z.string(),
        level: z.string().exactOptional(),
        password: z.string().exactOptional(),
        phone_number: z.string().exactOptional(),
        social_accounts: z.object({}).exactOptional(),
        timezone: z.string().exactOptional(),
        title: z.string().exactOptional(),
        two_factor_auth: z.string().exactOptional(),
        verified_at: z.iso.datetime({ offset: true }).exactOptional(),
        invitation_id: z.uuid().exactOptional(),
        nonce: z.string().exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdCustomdata: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
