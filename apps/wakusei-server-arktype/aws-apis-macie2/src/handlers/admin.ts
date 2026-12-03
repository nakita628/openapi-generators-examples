import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeOrganizationConfigurationResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
} from '../components'

export const getAdminConfiguration = os
  .route({
    method: 'GET',
    path: '/admin/configuration',
    description:
      'Retrieves the Amazon Macie configuration settings for an organization in Organizations.',
    successDescription: 'Success',
  })
  .output(DescribeOrganizationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminConfiguration = os
  .route({
    method: 'PATCH',
    path: '/admin/configuration',
    description:
      'Updates the Amazon Macie configuration settings for an organization in Organizations.',
    successDescription: 'Success',
  })
  .input(
    type({
      autoEnable: type('boolean').describe(
        'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
      ),
    }),
  )
  .output(UpdateOrganizationConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdmin = os
  .route({
    method: 'GET',
    path: '/admin',
    description:
      'Retrieves information about the delegated Amazon Macie administrator account for an organization in Organizations.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': type('string'),
    }),
  )
  .output(ListOrganizationAdminAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdmin = os
  .route({
    method: 'POST',
    path: '/admin',
    description:
      'Designates an account as the delegated Amazon Macie administrator account for an organization in Organizations.',
    successDescription: 'Success',
  })
  .input(
    type({
      adminAccountId: type('string').describe(
        'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
      ),
      'clientToken?': type('string').describe(
        'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
      ),
    }),
  )
  .output(EnableOrganizationAdminAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
