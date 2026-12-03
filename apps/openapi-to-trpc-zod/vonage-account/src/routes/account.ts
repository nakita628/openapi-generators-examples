import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountBalanceSchema,
  AccountSettingsSchema,
  RegisterEmailResponseSchema,
  SuccessSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountGetBalance: t.procedure
    .input(
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
      }),
    )
    .output(AccountBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterSender: t.procedure
    .input(
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
        application_ids: z
          .object({})
          .meta({
            description:
              "An optional array of additional ApplicationID's that the value is to be assigned to.",
            examples: [['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3']],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'An optional name to be attached to this binding',
            examples: ['my-email-link'],
          })
          .exactOptional(),
        provider: z
          .literal('email')
          .meta({
            description: 'The delivery method by which the value would be assigned. Always `email`',
            examples: ['email'],
          }),
        value: z
          .email()
          .meta({
            description: 'The email adress to attach to the application(s)',
            examples: ['bob@company.com'],
          }),
      }),
    )
    .output(RegisterEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSettings: t.procedure
    .input(
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
      }),
    )
    .output(AccountSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTopUp: t.procedure
    .input(
      z.object({
        api_key: z.string().meta({ examples: ['abcd1234'] }),
        api_secret: z.string().meta({ examples: ['ABCDEFGH01234abc'] }),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
