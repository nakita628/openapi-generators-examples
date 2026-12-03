import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FailureToleranceCountSchema,
  FailureTolerancePercentageSchema,
  MaxConcurrentCountSchema,
  MaxConcurrentPercentageSchema,
  OrganizationalUnitIdSchema,
  RegionConcurrencyTypeSchema,
  RegionListSchema,
  StackIdSchema,
} from '../components'

export const getActionImportStacksToStackSet = os
  .route({
    method: 'GET',
    path: '/#Action=ImportStacksToStackSet',
    description:
      'Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackSetName: z
        .string()
        .regex(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
      StackIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StackIdSchema),
        )
        .exactOptional(),
      StackIdsUrl: z
        .string()
        .regex(/(s3:\/\/|http(s?):\/\/).+/)
        .min(1)
        .max(5120)
        .exactOptional(),
      OrganizationalUnitIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(OrganizationalUnitIdSchema),
        )
        .exactOptional(),
      OperationPreferences: z
        .object({
          RegionConcurrencyType: z
            .intersection(
              RegionConcurrencyTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                }),
            )
            .exactOptional(),
          RegionOrder: z
            .intersection(
              RegionListSchema,
              z
                .any()
                .meta({
                  description:
                    'The order of the Regions where you want to perform the stack operation.',
                }),
            )
            .exactOptional(),
          FailureToleranceCount: z
            .intersection(
              FailureToleranceCountSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                }),
            )
            .exactOptional(),
          FailureTolerancePercentage: z
            .intersection(
              FailureTolerancePercentageSchema,
              z
                .any()
                .meta({
                  description:
                    "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                }),
            )
            .exactOptional(),
          MaxConcurrentCount: z
            .intersection(
              MaxConcurrentCountSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                }),
            )
            .exactOptional(),
          MaxConcurrentPercentage: z
            .intersection(
              MaxConcurrentPercentageSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        })
        .exactOptional(),
      OperationId: z
        .string()
        .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .min(1)
        .max(128)
        .exactOptional(),
      CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
      Action: z.literal('ImportStacksToStackSet'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionImportStacksToStackSet = os
  .route({
    method: 'POST',
    path: '/#Action=ImportStacksToStackSet',
    description:
      'Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ImportStacksToStackSet'), Version: z.literal('2010-05-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
