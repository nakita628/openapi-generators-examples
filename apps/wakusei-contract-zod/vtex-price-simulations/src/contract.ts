import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
        orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
        pricetable: z
          .string()
          .default('')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
      }),
    )
    .output(
      z.object({
        email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
        id: z.int().meta({ description: 'Price association ID' }),
        orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
        pricetable: z
          .string()
          .default('')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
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
      z.object({
        priceAssociationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1),
      }),
    )
    .output(
      z.object({
        email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
        id: z.int().meta({ description: 'Price association ID' }),
        orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
        pricetable: z
          .string()
          .default('')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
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
      z.object({
        priceAssociationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1),
        orderType: z.string().default('orderType').meta({ description: 'Order type' }),
        pricetable: z
          .string()
          .default('pricetable1')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('RR').meta({ description: 'Delivery location' }),
      }),
    )
    .output(
      z.object({
        email: z.any().default('').meta({ description: "User's email" }).exactOptional(),
        id: z.int().meta({ description: 'Price association ID' }),
        orderType: z.string().default('').meta({ description: 'Order type' }).exactOptional(),
        pricetable: z
          .string()
          .default('')
          .meta({ description: 'Name of the Price Table associated with the scenario' }),
        state: z.string().default('').meta({ description: 'Delivery location' }).exactOptional(),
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
      z.object({
        priceAssociationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1),
      }),
    )
    .output(
      z
        .string()
        .default('Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf'),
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
      z
        .object({
          fields: z
            .array(
              z
                .object({
                  name: z.string().default('orderType').meta({ description: 'Criteria name' }),
                  type: z.string().default('string').meta({ description: 'Criteria type' }),
                })
                .default({ name: 'orderType', type: 'string' }),
            )
            .default([
              { name: 'orderType', type: 'string' },
              { name: 'state', type: 'string' },
            ])
            .meta({ description: 'Order Configuration criteria' }),
          useEmail: z
            .boolean()
            .default(true)
            .meta({
              description: "If the custom price should use the user's e-mail to validate it",
            })
            .exactOptional(),
        })
        .default({
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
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
      z
        .object({
          fields: z
            .array(
              z
                .object({
                  name: z.string().default('orderType').meta({ description: 'Criteria name' }),
                  type: z.string().default('string').meta({ description: 'Criteria type' }),
                })
                .default({ name: 'orderType', type: 'string' }),
            )
            .default([
              { name: 'orderType', type: 'string' },
              { name: 'state', type: 'string' },
            ])
            .meta({ description: 'Order Configuration criteria' }),
          useEmail: z
            .boolean()
            .default(true)
            .meta({
              description: "If the custom price should use the user's e-mail to validate it",
            })
            .exactOptional(),
        })
        .default({
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        }),
    )
    .output(
      z
        .object({
          fields: z
            .array(
              z
                .object({
                  name: z.string().default('orderType').meta({ description: 'Criteria name' }),
                  type: z.string().default('string').meta({ description: 'Criteria type' }),
                })
                .default({ name: 'orderType', type: 'string' }),
            )
            .default([
              { name: 'orderType', type: 'string' },
              { name: 'state', type: 'string' },
            ])
            .meta({ description: 'Order Configuration criteria' }),
          useEmail: z
            .boolean()
            .default(true)
            .meta({
              description: "If the custom price should use the user's e-mail to validate it",
            })
            .exactOptional(),
        })
        .default({
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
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
      z
        .object({
          public: z
            .object({
              customSessionKeys: z
                .object({
                  value: z
                    .string()
                    .default('')
                    .meta({ description: 'Order Configuration criteria' }),
                })
                .default({ value: '{"state":"ES","orderType":"res"}' })
                .meta({
                  description: 'Contains every schema criteria. This is a serialized JSON object',
                }),
            })
            .meta({ description: 'Object to register session criteria' }),
        })
        .meta({ description: '' }),
    )
    .output(z.any()),
}
