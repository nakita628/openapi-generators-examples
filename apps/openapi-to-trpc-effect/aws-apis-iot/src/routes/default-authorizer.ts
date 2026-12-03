import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ClearDefaultAuthorizerResponseSchema,
  DescribeDefaultAuthorizerResponseSchema,
  SetDefaultAuthorizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const defaultAuthorizerRouter = t.router({
  getDefaultAuthorizer: t.procedure
    .output(Schema.toStandardSchemaV1(DescribeDefaultAuthorizerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDefaultAuthorizer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorizerName: Schema.String.check(
            Schema.isPattern(/[\w=,@-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The authorizer name.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetDefaultAuthorizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDefaultAuthorizer: t.procedure
    .output(Schema.toStandardSchemaV1(ClearDefaultAuthorizerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
