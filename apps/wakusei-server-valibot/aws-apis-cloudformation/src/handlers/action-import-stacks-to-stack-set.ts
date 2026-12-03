import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      StackSetName: v.pipe(
        v.string(),
        v.regex(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
      ),
      StackIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StackIdSchema),
        ),
      ),
      StackIdsUrl: v.optional(
        v.pipe(
          v.string(),
          v.regex(/(s3:\/\/|http(s?):\/\/).+/),
          v.minCodePoints(1),
          v.maxCodePoints(5120),
        ),
      ),
      OrganizationalUnitIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(OrganizationalUnitIdSchema),
        ),
      ),
      OperationPreferences: v.optional(
        v.pipe(
          v.partial(
            v.object({
              RegionConcurrencyType: v.intersect([
                RegionConcurrencyTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                  ),
                ),
              ]),
              RegionOrder: v.intersect([
                RegionListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The order of the Regions where you want to perform the stack operation.',
                  ),
                ),
              ]),
              FailureToleranceCount: v.intersect([
                FailureToleranceCountSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                  ),
                ),
              ]),
              FailureTolerancePercentage: v.intersect([
                FailureTolerancePercentageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                  ),
                ),
              ]),
              MaxConcurrentCount: v.intersect([
                MaxConcurrentCountSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                  ),
                ),
              ]),
              MaxConcurrentPercentage: v.intersect([
                MaxConcurrentPercentageSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
          ),
        ),
      ),
      OperationId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      ),
      CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
      Action: v.literal('ImportStacksToStackSet'),
      Version: v.literal('2010-05-15'),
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
    v.object({ Action: v.literal('ImportStacksToStackSet'), Version: v.literal('2010-05-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
