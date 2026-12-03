import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Pc2MigrationItemPriceSchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationItemPricesRouter = t.router({
  getPc2MigrationItemPrices: t.procedure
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
          v.description('The number of resources to be returned.'),
        ),
        offset: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
            ),
          ),
        ),
        pc2_migration_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.description('pc2_migration reference key'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        pc2_migration_item_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.description('item reference key'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        is_invalid_pc1_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
            v.description('check if pc1 autocorrection required'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        pc1_item_type: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['plan', 'addon']),
                  v.description('* `plan` - PLAN\n* `addon` - ADDON'),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['plan', 'addon']),
                  v.description('* `plan` - PLAN\n* `addon` - ADDON'),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['plan', 'addon']),
                  v.description('* `plan` - PLAN\n* `addon` - ADDON'),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['plan', 'addon']),
                  v.description('* `plan` - PLAN\n* `addon` - ADDON'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        is_recurring: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
              }),
            ),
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
                  pc2_migration_item_price: v.pipe(
                    Pc2MigrationItemPriceSchema,
                    v.description('Resource object representing pc2_migration_item_price'),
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
  postPc2MigrationItemPricesPc2MigrationItemPriceIdDelete: t.procedure
    .input(v.object({ 'pc2-migration-item-price-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          is_deleted: v.pipe(v.boolean(), v.metadata({ examples: [null], deprecated: false })),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationItemPricesPc2MigrationItemPriceId: t.procedure
    .input(v.object({ 'pc2-migration-item-price-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          pc2_migration_item_price: v.pipe(
            Pc2MigrationItemPriceSchema,
            v.description('Resource object representing pc2_migration_item_price'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemPricesPc2MigrationItemPriceId: t.procedure
    .input(v.object({ 'pc2-migration-item-price-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          pc2_migration_item_price: v.pipe(
            Pc2MigrationItemPriceSchema,
            v.description('Resource object representing pc2_migration_item_price'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
