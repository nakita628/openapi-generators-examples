import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SigninResponseSchema, SigninSchema, UserRecordSchema } from '../components'

const t = initTRPC.create()

export const signinRouter = t.router({
  postSignin: t.procedure
    .input(SigninSchema)
    .output(SigninResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigninSigninId: t.procedure
    .input(z.object({ signinId: z.int().meta({ examples: [1] }) }))
    .output(SigninSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigninSigninId: t.procedure
    .input(
      z.object({
        signinId: z.int().meta({ examples: [1] }),
        dt: z
          .number()
          .meta({
            description: 'The original scan time in number of seconds since 1/1/1970 (GMT)',
            examples: [1593409124.23],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: "The person's email", examples: ['jqp@example.com'] })
          .exactOptional(),
        id: z
          .int()
          .meta({ description: 'The record id', examples: [125] })
          .exactOptional(),
        name: z.string().meta({ description: "The person's name", examples: ['John Q. Public'] }),
        phone: z
          .string()
          .meta({ description: "The person's phone number", examples: ['(111)222-3333'] }),
      }),
    )
    .output(UserRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigninSigninId: t.procedure
    .input(z.object({ signinId: z.int().meta({ examples: [1] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
