import { os } from '@orpc/server'
import { type } from 'arktype'

export const postVCustomPricesRules = os
  .route({
    method: 'POST',
    path: '/_v/custom-prices/rules',
    tags: ['Price Association'],
    summary: 'Create price association',
    description: 'Creates a new price association for a shopping scenario',
  })
  .input(
    type({
      'email?': type('unknown').describe("User's email"),
      'orderType?': type('string').describe('Order type'),
      pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
      'state?': type('string').describe('Delivery location'),
    }),
  )
  .output(
    type({
      'email?': type('unknown').describe("User's email"),
      id: type('number.integer').describe('Price association ID'),
      'orderType?': type('string').describe('Order type'),
      pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
      'state?': type('string').describe('Delivery location'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVCustomPricesRulesPriceAssociationId = os
  .route({
    method: 'GET',
    path: '/_v/custom-prices/rules/{priceAssociationId}',
    tags: ['Price Association'],
    summary: 'Get price association by ID',
    description: 'Retrieves price association for a shopping scenario by its ID',
  })
  .input(
    type({
      priceAssociationId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'email?': type('unknown').describe("User's email"),
      id: type('number.integer').describe('Price association ID'),
      'orderType?': type('string').describe('Order type'),
      pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
      'state?': type('string').describe('Delivery location'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVCustomPricesRulesPriceAssociationId = os
  .route({
    method: 'PUT',
    path: '/_v/custom-prices/rules/{priceAssociationId}',
    tags: ['Price Association'],
    summary: 'Update price association by ID',
    description: 'Updates a price association for a shopping scenario by its ID',
  })
  .input(
    type({
      priceAssociationId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      orderType: type('string').describe('Order type'),
      pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
      state: type('string').describe('Delivery location'),
    }),
  )
  .output(
    type({
      'email?': type('unknown').describe("User's email"),
      id: type('number.integer').describe('Price association ID'),
      'orderType?': type('string').describe('Order type'),
      pricetable: type('string').describe('Name of the Price Table associated with the scenario'),
      'state?': type('string').describe('Delivery location'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVCustomPricesRulesPriceAssociationId = os
  .route({
    method: 'DELETE',
    path: '/_v/custom-prices/rules/{priceAssociationId}',
    tags: ['Price Association'],
    summary: 'Disassociate price association by ID',
    description: 'Disassociates a price association from a shopping scenario by its ID',
  })
  .input(
    type({
      priceAssociationId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVCustomPricesSessionSchema = os
  .route({
    method: 'GET',
    path: '/_v/custom-prices/session/schema',
    tags: ['Custom Prices'],
    summary: 'Get custom prices schema',
    description: 'Retrieves all custom price for all shopping scenarios',
  })
  .output(
    type({
      fields: type(
        type({
          name: type('string').describe('Criteria name'),
          type: type('string').describe('Criteria type'),
        }),
      )
        .array()
        .describe('Order Configuration criteria'),
      'useEmail?': type('boolean').describe(
        "If the custom price should use the user's e-mail to validate it",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVCustomPricesSessionSchema = os
  .route({
    method: 'POST',
    path: '/_v/custom-prices/session/schema',
    tags: ['Custom Prices'],
    summary: 'Create or Update custom prices schema',
    description: 'Creates a new custom price for a shopping scenario or updates an existing one',
  })
  .input(
    type({
      fields: type(
        type({
          name: type('string').describe('Criteria name'),
          type: type('string').describe('Criteria type'),
        }),
      )
        .array()
        .describe('Order Configuration criteria'),
      'useEmail?': type('boolean').describe(
        "If the custom price should use the user's e-mail to validate it",
      ),
    }),
  )
  .output(
    type({
      fields: type(
        type({
          name: type('string').describe('Criteria name'),
          type: type('string').describe('Criteria type'),
        }),
      )
        .array()
        .describe('Order Configuration criteria'),
      'useEmail?': type('boolean').describe(
        "If the custom price should use the user's e-mail to validate it",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
