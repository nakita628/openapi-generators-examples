import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeOrganizationConfigurationResponseSchema,
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
} from '../components'

export const getOrganizationConfiguration = os
  .route({
    method: 'GET',
    path: '/organization/configuration',
    description:
      'Returns information about the Organizations configuration for Security Hub. Can only be called from a Security Hub administrator account.',
    successDescription: 'Success',
  })
  .output(DescribeOrganizationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationConfiguration = os
  .route({
    method: 'POST',
    path: '/organization/configuration',
    description:
      'Used to update the configuration related to Organizations. Can only be called from a Security Hub administrator account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoEnable: v.pipe(
        v.boolean(),
        v.description(
          '<p>Whether to automatically enable Security Hub for new accounts in the organization.</p> <p>By default, this is <code>false</code>, and new accounts are not added automatically.</p> <p>To automatically enable Security Hub for new accounts, set this to <code>true</code>.</p>',
        ),
      ),
      AutoEnableStandards: v.optional(
        v.pipe(
          v.picklist(['NONE', 'DEFAULT']),
          v.description(
            '<p>Whether to automatically enable Security Hub <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-enable-disable.html">default standards</a> for new member accounts in the organization.</p> <p>By default, this parameter is equal to <code>DEFAULT</code>, and new member accounts are automatically enabled with default Security Hub standards.</p> <p>To opt out of enabling default standards for new member accounts, set this parameter equal to <code>NONE</code>.</p>',
          ),
        ),
      ),
    }),
  )
  .output(UpdateOrganizationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationAdminDisable = os
  .route({
    method: 'POST',
    path: '/organization/admin/disable',
    description:
      'Disables a Security Hub administrator account. Can only be called by the organization management account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AdminAccountId: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description(
          'The Amazon Web Services account identifier of the Security Hub administrator account.',
        ),
      ),
    }),
  )
  .output(DisableOrganizationAdminAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationAdminEnable = os
  .route({
    method: 'POST',
    path: '/organization/admin/enable',
    description:
      'Designates the Security Hub administrator account for an organization. Can only be called by the organization management account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AdminAccountId: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description(
          'The Amazon Web Services account identifier of the account to designate as the Security Hub administrator account.',
        ),
      ),
    }),
  )
  .output(EnableOrganizationAdminAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationAdmin = os
  .route({
    method: 'GET',
    path: '/organization/admin',
    description:
      'Lists the Security Hub administrator accounts. Can only be called by the organization management account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10),
        ),
      ),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListOrganizationAdminAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
