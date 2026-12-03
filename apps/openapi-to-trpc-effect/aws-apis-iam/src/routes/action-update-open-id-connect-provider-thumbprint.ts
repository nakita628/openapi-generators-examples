import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ThumbprintTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateOpenIDConnectProviderThumbprintRouter = t.router({
  getActionUpdateOpenIDConnectProviderThumbprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OpenIDConnectProviderArn: Schema.String.check(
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
          ThumbprintList: Schema.Array(ThumbprintTypeSchema).annotate({
            description: 'Contains a list of thumbprints of identity provider server certificates.',
          }),
          Action: Schema.Literal('UpdateOpenIDConnectProviderThumbprint'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateOpenIDConnectProviderThumbprint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateOpenIDConnectProviderThumbprint'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
