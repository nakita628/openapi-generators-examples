import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetDefaultPolicyVersionRouter = t.router({
  getActionSetDefaultPolicyVersion: t.procedure
    .input(
      v.object({
        PolicyArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        ),
        VersionId: v.pipe(v.string(), v.regex(/v[1-9][0-9]*(\.[A-Za-z0-9-]*)?/)),
        Action: v.literal('SetDefaultPolicyVersion'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetDefaultPolicyVersion: t.procedure
    .input(
      v.object({ Action: v.literal('SetDefaultPolicyVersion'), Version: v.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
