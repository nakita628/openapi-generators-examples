import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExpressionValueSchema, StandardNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDefineExpressionRouter = t.router({
  getActionDefineExpression: t.procedure
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Expression: z
          .object({ ExpressionName: StandardNameSchema, ExpressionValue: ExpressionValueSchema })
          .meta({
            description:
              'A named expression that can be evaluated at search time. Can be used to sort the search results, define other expressions, or return computed information in the search results. ',
          }),
        Action: z.literal('DefineExpression'),
        Version: z.literal('2013-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDefineExpression: t.procedure
    .input(z.object({ Action: z.literal('DefineExpression'), Version: z.literal('2013-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
