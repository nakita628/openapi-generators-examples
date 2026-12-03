import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ThumbprintTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateOpenIDConnectProviderThumbprintRouter = t.router({
  getActionUpdateOpenIDConnectProviderThumbprint: t.procedure
    .input(
      v.object({
        OpenIDConnectProviderArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        ),
        ThumbprintList: v.pipe(
          v.array(ThumbprintTypeSchema),
          v.description('Contains a list of thumbprints of identity provider server certificates.'),
        ),
        Action: v.literal('UpdateOpenIDConnectProviderThumbprint'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateOpenIDConnectProviderThumbprint: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateOpenIDConnectProviderThumbprint'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
