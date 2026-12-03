import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClearDefaultAuthorizerResponseSchema,
  DescribeDefaultAuthorizerResponseSchema,
  SetDefaultAuthorizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const defaultAuthorizerRouter = t.router({
  getDefaultAuthorizer: t.procedure.output(DescribeDefaultAuthorizerResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDefaultAuthorizer: t.procedure
    .input(
      v.object({
        authorizerName: v.pipe(
          v.pipe(v.string(), v.regex(/[\w=,@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The authorizer name.'),
        ),
      }),
    )
    .output(SetDefaultAuthorizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDefaultAuthorizer: t.procedure.output(ClearDefaultAuthorizerResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
