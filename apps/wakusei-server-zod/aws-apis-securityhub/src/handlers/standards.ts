import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      StandardsSubscriptionArns: z
        .array(NonEmptyStringSchema)
        .min(1)
        .max(25)
        .meta({ description: 'The ARNs of the standards subscriptions to disable.' }),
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
    z.object({
      StandardsSubscriptionRequests: z
        .array(StandardsSubscriptionRequestSchema)
        .min(1)
        .max(25)
        .meta({ description: 'The list of standards checks to enable.' }),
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
    z.object({
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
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
    z.object({
      StandardsSubscriptionArn: z.string().regex(/.*\S.*/),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      StandardsSubscriptionArns: z
        .array(NonEmptyStringSchema)
        .min(1)
        .max(25)
        .meta({
          description: 'The list of the standards subscription ARNs for the standards to retrieve.',
        })
        .exactOptional(),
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
    z.object({
      StandardsControlArn: z.string().regex(/.*\S.*/),
      ControlStatus: z
        .enum(['ENABLED', 'DISABLED'])
        .meta({ description: 'The updated status of the security standard control.' })
        .exactOptional(),
      DisabledReason: z
        .string()
        .regex(/.*\S.*/)
        .meta({
          description:
            'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateStandardsControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
