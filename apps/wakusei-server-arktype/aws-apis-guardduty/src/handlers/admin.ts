import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  ListOrganizationAdminAccountsResponseSchema,
} from '../components'

export const postAdminDisable = os
  .route({
    method: 'POST',
    path: '/admin/disable',
    description:
      'Disables an Amazon Web Services account within the Organization as the GuardDuty delegated administrator.',
    successDescription: 'Success',
  })
  .input(
    type({
      adminAccountId: type('string').describe(
        'The Amazon Web Services Account ID for the organizations account to be disabled as a GuardDuty delegated administrator.',
      ),
    }),
  )
  .output(DisableOrganizationAdminAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminEnable = os
  .route({
    method: 'POST',
    path: '/admin/enable',
    description:
      'Enables an Amazon Web Services account within the organization as the GuardDuty delegated administrator.',
    successDescription: 'Success',
  })
  .input(
    type({
      adminAccountId: type('string').describe(
        'The Amazon Web Services Account ID for the organization account to be enabled as a GuardDuty delegated administrator.',
      ),
    }),
  )
  .output(EnableOrganizationAdminAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdmin = os
  .route({
    method: 'GET',
    path: '/admin',
    description: 'Lists the accounts configured as GuardDuty delegated administrators.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListOrganizationAdminAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
