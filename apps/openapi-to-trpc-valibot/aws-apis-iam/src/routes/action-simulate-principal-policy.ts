import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        PolicySourceArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          ),
        ),
        PolicyInputList: v.optional(v.array(PolicyDocumentTypeSchema)),
        PermissionsBoundaryPolicyInputList: v.optional(v.array(PolicyDocumentTypeSchema)),
        ActionNames: v.array(ActionNameTypeSchema),
        ResourceArns: v.optional(v.array(ResourceNameTypeSchema)),
        ResourcePolicy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(131072),
          ),
        ),
        ResourceOwner: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        CallerArn: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        ContextEntries: v.optional(v.array(ContextEntrySchema)),
        ResourceHandlingOption: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        Marker: v.optional(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
        ),
        Action: v.literal('SimulatePrincipalPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSimulatePrincipalPolicy: t.procedure
    .input(
      v.object({
        MaxItems: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('SimulatePrincipalPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
