import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConditionKeyValueMapSchema,
  CreateResourcePolicyResponseSchema,
  CreateResourcePolicyStatementResponseSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteResourcePolicyStatementResponseSchema,
  DescribeResourcePolicyResponseSchema,
  OperationSchema,
  PrincipalSchema,
  UpdateResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const policyRouter = t.router({
  getPolicyResourceArn: t.procedure
    .input(v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }))
    .output(DescribeResourcePolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPolicyResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        expectedRevisionId: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
        ),
        policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2)),
          v.description(
            '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
          ),
        ),
      }),
    )
    .output(UpdateResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolicyResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        policy: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2)),
          v.description(
            '<p>A resource policy to add to the resource. The policy is a JSON structure that contains one or more statements that define the policy. The policy must follow the IAM syntax. For more information about the contents of a JSON policy document, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies.html"> IAM JSON policy reference </a>. </p> <p>If the policy isn\'t valid, Amazon Lex returns a validation exception.</p>',
          ),
        ),
      }),
    )
    .output(CreateResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePolicyResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        expectedRevisionId: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
        ),
      }),
    )
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolicyResourceArnStatements: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        expectedRevisionId: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
        ),
        statementId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^([0-9a-zA-Z][_-]?)+$/),
            v.minCodePoints(1),
            v.maxCodePoints(100),
          ),
          v.description(
            'The name of the statement. The ID is the same as the <code>Sid</code> IAM property. The statement name must be unique within the policy. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_sid.html">IAM JSON policy elements: Sid</a>. ',
          ),
        ),
        effect: v.pipe(
          v.picklist(['Allow', 'Deny']),
          v.description(
            'Determines whether the statement allows or denies access to the resource.',
          ),
        ),
        principal: v.pipe(
          v.array(PrincipalSchema),
          v.description(
            'An IAM principal, such as an IAM users, IAM roles, or AWS services that is allowed or denied access to a resource. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html">AWS JSON policy elements: Principal</a>.',
          ),
        ),
        action: v.pipe(
          v.array(OperationSchema),
          v.description(
            'The Amazon Lex action that this policy either allows or denies. The action must apply to the resource type of the specified ARN. For more information, see <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_amazonlexv2.html"> Actions, resources, and condition keys for Amazon Lex V2</a>.',
          ),
        ),
        condition: v.optional(
          v.pipe(
            v.record(v.string(), ConditionKeyValueMapSchema),
            v.description(
              '<p>Specifies a condition when the policy is in effect. If the principal of the policy is a service principal, you must provide two condition blocks, one with a SourceAccount global condition key and one with a SourceArn global condition key.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition.html">IAM JSON policy elements: Condition </a>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(CreateResourcePolicyStatementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePolicyResourceArnStatementsStatementId: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        statementId: v.pipe(
          v.string(),
          v.regex(/^([0-9a-zA-Z][_-]?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        expectedRevisionId: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
        ),
      }),
    )
    .output(DeleteResourcePolicyStatementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
