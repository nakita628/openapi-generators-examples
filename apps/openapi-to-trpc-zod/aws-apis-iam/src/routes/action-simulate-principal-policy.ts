import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionNameTypeSchema,
  ContextEntrySchema,
  PolicyDocumentTypeSchema,
  ResourceNameTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ActionSimulatePrincipalPolicyRouter = t.router({
  getActionSimulatePrincipalPolicy: t.procedure
    .input(
      z.object({
        PolicySourceArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          }),
        PolicyInputList: z.array(PolicyDocumentTypeSchema).exactOptional(),
        PermissionsBoundaryPolicyInputList: z.array(PolicyDocumentTypeSchema).exactOptional(),
        ActionNames: z.array(ActionNameTypeSchema),
        ResourceArns: z.array(ResourceNameTypeSchema).exactOptional(),
        ResourcePolicy: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(131072)
          .exactOptional(),
        ResourceOwner: z.string().min(1).max(2048).exactOptional(),
        CallerArn: z.string().min(1).max(2048).exactOptional(),
        ContextEntries: z.array(ContextEntrySchema).exactOptional(),
        ResourceHandlingOption: z.string().min(1).max(64).exactOptional(),
        MaxItems: z.int().min(1).max(1000).exactOptional(),
        Marker: z
          .string()
          .regex(/[\u0020-\u00FF]+/)
          .min(1)
          .max(320)
          .exactOptional(),
        Action: z.literal('SimulatePrincipalPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSimulatePrincipalPolicy: t.procedure
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('SimulatePrincipalPolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
