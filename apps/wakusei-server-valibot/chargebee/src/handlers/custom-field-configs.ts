import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      entity_type: v.pipe(
        v.picklist([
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
        ]),
        v.metadata({ examples: [null], deprecated: false }),
      ),
      api_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.metadata({ examples: [null], deprecated: false }),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        custom_field_config: v.pipe(
          CustomFieldConfigSchema,
          v.description('Resource object representing custom_field_config.\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [null], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
      ),
      entity_type: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: [null], deprecated: false }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({
        list: v.pipe(
          v.array(
            v.pipe(
              v.object({
                custom_field_config: v.pipe(
                  CustomFieldConfigSchema,
                  v.description('Resource object representing custom_field_config'),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        next_offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
