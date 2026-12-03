import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
        orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
      }),
    )
    .output(
      v.object({
        email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price association ID')),
        orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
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
      v.object({
        priceAssociationId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    )
    .output(
      v.object({
        email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price association ID')),
        orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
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
      v.object({
        priceAssociationId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        orderType: v.pipe(v.optional(v.string(), 'orderType'), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), 'pricetable1'),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), 'RR'), v.description('Delivery location')),
      }),
    )
    .output(
      v.object({
        email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price association ID')),
        orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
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
      v.object({
        priceAssociationId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    )
    .output(
      v.optional(
        v.string(),
        'Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf',
      ),
    ),
  getVCustomPricesSessionSchema: oc
    .route({
      method: 'GET',
      path: '/_v/custom-prices/session/schema',
      tags: ['Custom Prices'],
      summary: 'Get custom prices schema',
      description: 'Retrieves all custom price for all shopping scenarios',
    })
    .output(
      v.optional(
        v.object({
          fields: v.pipe(
            v.optional(
              v.array(
                v.optional(
                  v.object({
                    name: v.pipe(
                      v.optional(v.string(), 'orderType'),
                      v.description('Criteria name'),
                    ),
                    type: v.pipe(v.optional(v.string(), 'string'), v.description('Criteria type')),
                  }),
                  { name: 'orderType', type: 'string' },
                ),
              ),
              [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
            ),
            v.description('Order Configuration criteria'),
          ),
          useEmail: v.pipe(
            v.optional(v.boolean(), true),
            v.description("If the custom price should use the user's e-mail to validate it"),
          ),
        }),
        {
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        },
      ),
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
      v.optional(
        v.object({
          fields: v.pipe(
            v.optional(
              v.array(
                v.optional(
                  v.object({
                    name: v.pipe(
                      v.optional(v.string(), 'orderType'),
                      v.description('Criteria name'),
                    ),
                    type: v.pipe(v.optional(v.string(), 'string'), v.description('Criteria type')),
                  }),
                  { name: 'orderType', type: 'string' },
                ),
              ),
              [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
            ),
            v.description('Order Configuration criteria'),
          ),
          useEmail: v.pipe(
            v.optional(v.boolean(), true),
            v.description("If the custom price should use the user's e-mail to validate it"),
          ),
        }),
        {
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        },
      ),
    )
    .output(
      v.optional(
        v.object({
          fields: v.pipe(
            v.optional(
              v.array(
                v.optional(
                  v.object({
                    name: v.pipe(
                      v.optional(v.string(), 'orderType'),
                      v.description('Criteria name'),
                    ),
                    type: v.pipe(v.optional(v.string(), 'string'), v.description('Criteria type')),
                  }),
                  { name: 'orderType', type: 'string' },
                ),
              ),
              [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
            ),
            v.description('Order Configuration criteria'),
          ),
          useEmail: v.pipe(
            v.optional(v.boolean(), true),
            v.description("If the custom price should use the user's e-mail to validate it"),
          ),
        }),
        {
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        },
      ),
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
      v.pipe(
        v.object({
          public: v.pipe(
            v.object({
              customSessionKeys: v.pipe(
                v.optional(
                  v.object({
                    value: v.pipe(
                      v.optional(v.string(), ''),
                      v.description('Order Configuration criteria'),
                    ),
                  }),
                  { value: '{"state":"ES","orderType":"res"}' },
                ),
                v.description('Contains every schema criteria. This is a serialized JSON object'),
              ),
            }),
            v.description('Object to register session criteria'),
          ),
        }),
        v.description(''),
      ),
    )
    .output(v.any()),
}
