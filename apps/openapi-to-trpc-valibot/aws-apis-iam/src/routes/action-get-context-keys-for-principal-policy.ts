import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicyDocumentTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionGetContextKeysForPrincipalPolicyRouter = t.router({
  getActionGetContextKeysForPrincipalPolicy: t.procedure
    .input(
      v.object({
        PolicySourceArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        ),
        PolicyInputList: v.optional(v.array(PolicyDocumentTypeSchema)),
        Action: v.literal('GetContextKeysForPrincipalPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetContextKeysForPrincipalPolicy: t.procedure
    .input(
      v.object({
        Action: v.literal('GetContextKeysForPrincipalPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
