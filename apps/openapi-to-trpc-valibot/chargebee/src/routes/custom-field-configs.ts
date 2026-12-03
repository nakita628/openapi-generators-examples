import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomFieldConfigSchema } from '../components'

const t = initTRPC.create()

export const customFieldConfigsRouter = t.router({
  getCustomFieldConfigsRetrieve: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldConfigs: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
