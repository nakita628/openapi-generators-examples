import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribePartnersRouter = t.router({
  getActionDescribePartners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccountId: Schema.String.check(
            Schema.isPattern(/^[0-9]+$/),
            Schema.makeFilter((input) => [...input].length === 12, {
              expected: 'a string of 12 characters',
            }),
          ),
          ClusterIdentifier: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-]+$/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
          DatabaseName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u),
              Schema.makeFilter((input) => [...input].length <= 127, {
                expected: 'a string of at most 127 characters',
              }),
            ),
          ),
          PartnerName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9\-_]+$/),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          Action: Schema.Literal('DescribePartners'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePartners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribePartners'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
