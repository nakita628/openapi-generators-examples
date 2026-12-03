import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListOrganizationServiceAccessStatusResponseSchema,
  StartOrganizationServiceAccessUpdateResponseSchema,
} from '../components'

export const getOrganizationsServiceAccess = os
  .route({
    method: 'GET',
    path: '/organizations/service-access',
    description:
      'Gets the status of the Service Linked Role (SLR) deployment for the accounts in a given Amazon Web Services Organization.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'nextToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    }),
  )
  .output(ListOrganizationServiceAccessStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsServiceAccess = os
  .route({
    method: 'POST',
    path: '/organizations/service-access',
    description:
      'Enables the Network Manager service for an Amazon Web Services Organization. This can only be called by a management account within the organization. ',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
        ),
    }),
  )
  .output(StartOrganizationServiceAccessUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
