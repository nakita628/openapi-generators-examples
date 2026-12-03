import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionUpdateSAMLProviderRouter = t.router({
  getActionUpdateSAMLProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SAMLMetadataDocument: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1000, {
              expected: 'a string of at least 1000 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 10000000, {
              expected: 'a string of at most 10000000 characters',
            }),
          ),
          SAMLProviderArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          }),
          Action: Schema.Literal('UpdateSAMLProvider'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateSAMLProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateSAMLProvider'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
