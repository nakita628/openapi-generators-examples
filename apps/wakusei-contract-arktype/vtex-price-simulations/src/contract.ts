import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  postVCustomPricesRules: oc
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
    ),
  getVCustomPricesRulesPriceAssociationId: oc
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
    ),
  putVCustomPricesRulesPriceAssociationId: oc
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
    ),
  deleteVCustomPricesRulesPriceAssociationId: oc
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
    .output(type('string')),
  getVCustomPricesSessionSchema: oc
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
    ),
  postVCustomPricesSessionSchema: oc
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
    ),
  postSessions: oc
    .route({
      method: 'POST',
      path: '/sessions/',
      tags: ['Session Management'],
      summary: 'Update Order Configuration',
      description:
        'Updates the Order Configuration. You should use this route every time you edit a configuration value',
    })
    .input(
      type({
        public: type({
          customSessionKeys: type({
            value: type('string').describe('Order Configuration criteria'),
          }).describe('Contains every schema criteria. This is a serialized JSON object'),
        }).describe('Object to register session criteria'),
      }).describe(''),
    )
    .output(type('unknown')),
}
