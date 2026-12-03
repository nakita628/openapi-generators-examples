import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StandardNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAnalysisSchemesRouter = t.router({
  getActionDescribeAnalysisSchemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DomainName: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]+/),
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 28, {
              expected: 'a string of at most 28 characters',
            }),
          ).annotate({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
          AnalysisSchemeNames: Schema.optionalKey(Schema.Array(StandardNameSchema)),
          Deployed: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DescribeAnalysisSchemes'),
          Version: Schema.Literal('2013-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAnalysisSchemes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeAnalysisSchemes'),
          Version: Schema.Literal('2013-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
