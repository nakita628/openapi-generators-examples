import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      entity_type: type(
        "'customer' | 'subscription' | 'plan' | 'addon' | 'invoice' | 'credit_note' | 'item_family' | 'plan_item' | 'addon_item' | 'charge_item' | 'plan_price' | 'addon_price' | 'charge_price' | 'coupon' | 'quote'",
      ),
      api_name: type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
    }),
  )
  .output(
    type({
      custom_field_config: CustomFieldConfigSchema.describe(
        'Resource object representing custom_field_config.\n',
      ),
    }),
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
      'entity_type?': type(
        "'customer' | 'subscription' | 'plan' | 'addon' | 'invoice' | 'credit_note' | 'item_family' | 'plan_item' | 'addon_item' | 'charge_item' | 'plan_price' | 'addon_price' | 'charge_price' | 'coupon' | 'quote'",
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          custom_field_config: CustomFieldConfigSchema.describe(
            'Resource object representing custom_field_config',
          ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
