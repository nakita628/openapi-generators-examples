import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeyTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUntagOpenIDConnectProviderRouter = t.router({
  getActionUntagOpenIDConnectProvider: t.procedure
    .input(
      v.object({
        OpenIDConnectProviderArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        ),
        TagKeys: v.pipe(v.array(TagKeyTypeSchema), v.maxLength(50)),
        Action: v.literal('UntagOpenIDConnectProvider'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagOpenIDConnectProvider: t.procedure
    .input(
      v.object({
        Action: v.literal('UntagOpenIDConnectProvider'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
