import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
    )
    .output(AccountBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterSender: t.procedure
    .input(
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
        application_ids: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "An optional array of additional ApplicationID's that the value is to be assigned to.",
            ),
            v.metadata({
              examples: [['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3']],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional name to be attached to this binding'),
            v.metadata({ examples: ['my-email-link'] }),
          ),
        ),
        provider: v.pipe(
          v.literal('email'),
          v.description('The delivery method by which the value would be assigned. Always `email`'),
          v.metadata({ examples: ['email'] }),
        ),
        value: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email adress to attach to the application(s)'),
          v.metadata({ examples: ['bob@company.com'] }),
        ),
      }),
    )
    .output(RegisterEmailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSettings: t.procedure
    .input(
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
    )
    .output(AccountSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTopUp: t.procedure
    .input(
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
