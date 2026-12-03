import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ServiceNamespaceTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionListPoliciesGrantingServiceAccessRouter = t.router({
  getActionListPoliciesGrantingServiceAccess: t.procedure
    .input(
      z.object({
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        Arn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          }),
        ServiceNamespaces: z.array(ServiceNamespaceTypeSchema).min(1).max(200),
        Action: z.literal('ListPoliciesGrantingServiceAccess'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPoliciesGrantingServiceAccess: t.procedure
    .input(
      z.object({
        Action: z.literal('ListPoliciesGrantingServiceAccess'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
