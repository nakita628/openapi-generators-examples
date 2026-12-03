import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CollectionResponsePublicTaxRateGroupForwardPagingSchema,
  PublicTaxRateGroupSchema,
} from './components'

export const contract = {
  getTaxRates202609TaxRates: oc
    .route({
      method: 'GET',
      path: '/tax-rates/2026-09/tax-rates',
      tags: ['Basic'],
      summary: 'Get all tax rates',
      description:
        'Retrieve a paginated list of all tax rates set up in the account tax rate library',
      successDescription: 'successful operation',
    })
    .input(
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'after?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    )
    .output(CollectionResponsePublicTaxRateGroupForwardPagingSchema),
  getTaxRates202609TaxRatesTaxRateGroupId: oc
    .route({
      method: 'GET',
      path: '/tax-rates/2026-09/tax-rates/{taxRateGroupId}',
      tags: ['Basic'],
      summary: 'Get a specific tax rate',
      description: 'Retrieve a specific tax rate by its `taxRateGroupId`.',
      successDescription: 'successful operation',
    })
    .input(type({ taxRateGroupId: type('string') }))
    .output(PublicTaxRateGroupSchema),
}
