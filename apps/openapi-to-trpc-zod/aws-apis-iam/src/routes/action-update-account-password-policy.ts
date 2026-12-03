import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionUpdateAccountPasswordPolicyRouter = t.router({
  getActionUpdateAccountPasswordPolicy: t.procedure
    .input(
      z.object({
        MinimumPasswordLength: z.int().min(6).max(128).exactOptional(),
        RequireSymbols: z.boolean().exactOptional(),
        RequireNumbers: z.boolean().exactOptional(),
        RequireUppercaseCharacters: z.boolean().exactOptional(),
        RequireLowercaseCharacters: z.boolean().exactOptional(),
        AllowUsersToChangePassword: z.boolean().exactOptional(),
        MaxPasswordAge: z.int().min(1).max(1095).exactOptional(),
        PasswordReusePrevention: z.int().min(1).max(24).exactOptional(),
        HardExpiry: z.boolean().exactOptional(),
        Action: z.literal('UpdateAccountPasswordPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAccountPasswordPolicy: t.procedure
    .input(
      z.object({
        Action: z.literal('UpdateAccountPasswordPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
