import { os } from '@orpc/server'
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

export const getPolicyResourceArn = os
  .route({
    method: 'GET',
    path: '/policy/{resourceArn}/',
    description: 'Gets the resource policy and policy revision for a bot or bot alias.',
    successDescription: 'Success',
  })
  .input(v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }))
  .output(DescribeResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPolicyResourceArn = os
  .route({
    method: 'POST',
    path: '/policy/{resourceArn}/',
    description: 'Creates a new resource policy with the specified policy statements.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPolicyResourceArn = os
  .route({
    method: 'PUT',
    path: '/policy/{resourceArn}/',
    description:
      "Replaces the existing resource policy for a bot or bot alias with a new one. If the policy doesn't exist, Amazon Lex returns an exception.",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePolicyResourceArn = os
  .route({
    method: 'DELETE',
    path: '/policy/{resourceArn}/',
    description:
      "Removes an existing policy from a bot or bot alias. If the resource doesn't have a policy attached, Amazon Lex returns an exception.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
      expectedRevisionId: v.optional(
        v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(5)),
      ),
    }),
  )
  .output(DeleteResourcePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPolicyResourceArnStatements = os
  .route({
    method: 'POST',
    path: '/policy/{resourceArn}/statements/',
    description:
      "<p>Adds a new resource policy statement to a bot or bot alias. If a resource policy exists, the statement is added to the current resource policy. If a policy doesn't exist, a new policy is created.</p> <p>You can't create a resource policy statement that allows cross-account access.</p>",
    successDescription: 'Success',
  })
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
        v.description('Determines whether the statement allows or denies access to the resource.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePolicyResourceArnStatementsStatementId = os
  .route({
    method: 'DELETE',
    path: '/policy/{resourceArn}/statements/{statementId}/',
    description:
      "Deletes a policy statement from a resource policy. If you delete the last statement from a policy, the policy is deleted. If you specify a statement ID that doesn't exist in the policy, or if the bot or bot alias doesn't have a policy attached, Amazon Lex returns an exception.",
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
