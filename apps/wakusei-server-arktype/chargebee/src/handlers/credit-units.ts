import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreditUnitSchema } from '../components'

export const getCreditUnits = os
  .route({
    method: 'GET',
    path: '/credit_units',
    tags: ['credit_units'],
    summary: 'List credit units',
    description:
      'Retrieves a paginated list of credit units meeting **all** the conditions specified in the filter parameters.\n',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type("'active' | 'archived'").describe(
            '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
          ),
          'in?': type("'active' | 'archived'").describe(
            '* `active` - The credit unit is active.\n* `archived` - The credit unit is archived; it can be reactivated.',
          ),
        }),
      ),
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          credit_unit: CreditUnitSchema.describe('Resource object representing credit_unit'),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditUnits = os
  .route({
    method: 'POST',
    path: '/credit_units',
    tags: ['credit_units'],
    summary: 'Create a credit unit',
    description: 'Creates a new credit unit in the `active` status.\n',
  })
  .output(
    type({ credit_unit: CreditUnitSchema.describe('Resource object representing credit unit\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditUnitsCreditUnitIdArchiveCommand = os
  .route({
    method: 'POST',
    path: '/credit_units/{credit-unit-id}/archive_command',
    tags: ['credit_units'],
    summary: 'Archive a credit unit',
    description:
      'Archives an `active` credit unit. Once archived, the credit unit can no longer be used to create grant configurations for items and grant configuration overrides for subscriptions. Any grants that were already configured for this credit unit will continue to be effective.\n',
  })
  .input(type({ 'credit-unit-id': type('string') }))
  .output(
    type({ credit_unit: CreditUnitSchema.describe('Resource object representing credit unit\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditUnitsCreditUnitId = os
  .route({
    method: 'POST',
    path: '/credit_units/{credit-unit-id}',
    tags: ['credit_units'],
    summary: 'Update a credit unit',
    description: 'Updates an existing credit unit.\n',
  })
  .input(type({ 'credit-unit-id': type('string') }))
  .output(
    type({ credit_unit: CreditUnitSchema.describe('Resource object representing credit unit\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreditUnitsCreditUnitIdReactivateCommand = os
  .route({
    method: 'POST',
    path: '/credit_units/{credit-unit-id}/reactivate_command',
    tags: ['credit_units'],
    summary: 'Reactivate a credit unit',
    description:
      'Reactivates an `archived` credit unit. Once reactivated, the credit unit can be used to configure grants for plans, add-ons, and charges, as well as grant configuration overrides for subscriptions.\n',
  })
  .input(type({ 'credit-unit-id': type('string') }))
  .output(
    type({ credit_unit: CreditUnitSchema.describe('Resource object representing credit unit\n') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
