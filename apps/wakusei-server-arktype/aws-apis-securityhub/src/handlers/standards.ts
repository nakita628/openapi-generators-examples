import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchDisableStandardsResponseSchema,
  BatchEnableStandardsResponseSchema,
  DescribeStandardsControlsResponseSchema,
  DescribeStandardsResponseSchema,
  GetEnabledStandardsResponseSchema,
  NonEmptyStringSchema,
  StandardsSubscriptionRequestSchema,
  UpdateStandardsControlResponseSchema,
} from '../components'

export const postStandardsDeregister = os
  .route({
    method: 'POST',
    path: '/standards/deregister',
    description:
      '<p>Disables the standards specified by the provided <code>StandardsSubscriptionArns</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards.html">Security Standards</a> section of the <i>Security Hub User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      StandardsSubscriptionArns: type(type(NonEmptyStringSchema).array())
        .and(type('1 <= unknown[] <= 25'))
        .describe('The ARNs of the standards subscriptions to disable.'),
    }),
  )
  .output(BatchDisableStandardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStandardsRegister = os
  .route({
    method: 'POST',
    path: '/standards/register',
    description:
      '<p>Enables the standards specified by the provided <code>StandardsArn</code>. To obtain the ARN for a standard, use the <code>DescribeStandards</code> operation.</p> <p>For more information, see the <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards.html">Security Standards</a> section of the <i>Security Hub User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      StandardsSubscriptionRequests: type(type(StandardsSubscriptionRequestSchema).array())
        .and(type('1 <= unknown[] <= 25'))
        .describe('The list of standards checks to enable.'),
    }),
  )
  .output(BatchEnableStandardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStandards = os
  .route({
    method: 'GET',
    path: '/standards',
    description:
      '<p>Returns a list of the available standards in Security Hub.</p> <p>For each standard, the results include the standard ARN, the name, and a description. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(DescribeStandardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStandardsControlsStandardsSubscriptionArn = os
  .route({
    method: 'GET',
    path: '/standards/controls/{StandardsSubscriptionArn}',
    description:
      '<p>Returns a list of security standards controls.</p> <p>For each control, the results include information about whether it is currently enabled, the severity, and a link to remediation information.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      StandardsSubscriptionArn: type('string').and(/.*\S.*/),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(DescribeStandardsControlsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStandardsGet = os
  .route({
    method: 'POST',
    path: '/standards/get',
    description: 'Returns a list of the standards that are currently enabled.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'StandardsSubscriptionArns?': type(type(NonEmptyStringSchema).array())
        .and(type('1 <= unknown[] <= 25'))
        .describe('The list of the standards subscription ARNs for the standards to retrieve.'),
    }),
  )
  .output(GetEnabledStandardsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchStandardsControlStandardsControlArn = os
  .route({
    method: 'PATCH',
    path: '/standards/control/{StandardsControlArn}',
    description:
      'Used to control whether an individual security standard control is enabled or disabled.',
    successDescription: 'Success',
  })
  .input(
    type({
      StandardsControlArn: type('string').and(/.*\S.*/),
      'ControlStatus?': type("'ENABLED' | 'DISABLED'").describe(
        'The updated status of the security standard control.',
      ),
      'DisabledReason?': type('string')
        .and(/.*\S.*/)
        .describe(
          'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
        ),
    }),
  )
  .output(UpdateStandardsControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
