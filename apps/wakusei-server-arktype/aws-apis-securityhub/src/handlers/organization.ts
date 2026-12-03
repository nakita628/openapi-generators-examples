import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      AutoEnable: type('boolean').describe(
        '<p>Whether to automatically enable Security Hub for new accounts in the organization.</p> <p>By default, this is <code>false</code>, and new accounts are not added automatically.</p> <p>To automatically enable Security Hub for new accounts, set this to <code>true</code>.</p>',
      ),
      'AutoEnableStandards?': type("'NONE' | 'DEFAULT'").describe(
        '<p>Whether to automatically enable Security Hub <a href="https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards-enable-disable.html">default standards</a> for new member accounts in the organization.</p> <p>By default, this parameter is equal to <code>DEFAULT</code>, and new member accounts are automatically enabled with default Security Hub standards.</p> <p>To opt out of enabling default standards for new member accounts, set this parameter equal to <code>NONE</code>.</p>',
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
    type({
      AdminAccountId: type('string')
        .and(/.*\S.*/)
        .describe(
          'The Amazon Web Services account identifier of the Security Hub administrator account.',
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
    type({
      AdminAccountId: type('string')
        .and(/.*\S.*/)
        .describe(
          'The Amazon Web Services account identifier of the account to designate as the Security Hub administrator account.',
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
    type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListOrganizationAdminAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
