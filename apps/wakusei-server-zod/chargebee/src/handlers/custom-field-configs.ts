import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomFieldConfigSchema } from '../components'

export const getCustomFieldConfigsRetrieve = os
  .route({
    method: 'GET',
    path: '/custom_field_configs/retrieve',
    tags: ['custom_field_configs'],
    summary: 'Retrieve a custom field configuration',
    description:
      'Retrieves the configuration for the [custom field](/docs/api/advanced-features#custom-fields) that matches the specified entity type and API name.\n',
  })
  .input(
    z.object({
      entity_type: z
        .enum([
          'customer',
          'subscription',
          'plan',
          'addon',
          'invoice',
          'credit_note',
          'item_family',
          'plan_item',
          'addon_item',
          'charge_item',
          'plan_price',
          'addon_price',
          'charge_price',
          'coupon',
          'quote',
        ])
        .meta({ examples: [null], deprecated: false }),
      api_name: z
        .string()
        .max(50)
        .meta({ examples: [null], deprecated: false }),
    }),
  )
  .output(
    z
      .object({
        custom_field_config: CustomFieldConfigSchema.meta({
          description: 'Resource object representing custom_field_config.\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomFieldConfigs = os
  .route({
    method: 'GET',
    path: '/custom_field_configs',
    tags: ['custom_field_configs'],
    summary: 'List custom field configurations',
    description:
      'Lists the configurations for all [custom fields](/docs/api/advanced-features#custom-fields) defined for the specified entity type.\n',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      entity_type: z
        .enum([
          'customer',
          'subscription',
          'plan',
          'addon',
          'invoice',
          'credit_note',
          'item_family',
          'plan_item',
          'addon_item',
          'charge_item',
          'plan_price',
          'addon_price',
          'charge_price',
          'coupon',
          'quote',
        ])
        .meta({ examples: [null], deprecated: false })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                custom_field_config: CustomFieldConfigSchema.meta({
                  description: 'Resource object representing custom_field_config',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
