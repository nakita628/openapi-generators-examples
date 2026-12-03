import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ThumbprintTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateOpenIDConnectProviderThumbprintRouter = t.router({
  getActionUpdateOpenIDConnectProviderThumbprint: t.procedure
    .input(
      z.object({
        OpenIDConnectProviderArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          }),
        ThumbprintList: z
          .array(ThumbprintTypeSchema)
          .meta({
            description: 'Contains a list of thumbprints of identity provider server certificates.',
          }),
        Action: z.literal('UpdateOpenIDConnectProviderThumbprint'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateOpenIDConnectProviderThumbprint: t.procedure
    .input(
      z.object({
        Action: z.literal('UpdateOpenIDConnectProviderThumbprint'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
