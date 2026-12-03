import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({
        signinId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    )
    .output(SigninSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigninSigninId: t.procedure
    .input(
      v.object({
        signinId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        dt: v.optional(
          v.pipe(
            v.number(),
            v.description('The original scan time in number of seconds since 1/1/1970 (GMT)'),
            v.metadata({ examples: [1593409124.23] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description("The person's email"),
            v.metadata({ examples: ['jqp@example.com'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The record id'),
            v.metadata({ examples: [125] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description("The person's name"),
          v.metadata({ examples: ['John Q. Public'] }),
        ),
        phone: v.pipe(
          v.string(),
          v.description("The person's phone number"),
          v.metadata({ examples: ['(111)222-3333'] }),
        ),
      }),
    )
    .output(UserRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigninSigninId: t.procedure
    .input(
      v.object({
        signinId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
