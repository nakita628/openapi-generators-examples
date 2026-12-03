import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ServiceNamespaceTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionListPoliciesGrantingServiceAccessRouter = t.router({
  getActionListPoliciesGrantingServiceAccess: t.procedure
    .input(
      v.object({
        Marker: v.optional(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
        ),
        Arn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        ),
        ServiceNamespaces: v.pipe(
          v.array(ServiceNamespaceTypeSchema),
          v.minLength(1),
          v.maxLength(200),
        ),
        Action: v.literal('ListPoliciesGrantingServiceAccess'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPoliciesGrantingServiceAccess: t.procedure
    .input(
      v.object({
        Action: v.literal('ListPoliciesGrantingServiceAccess'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
