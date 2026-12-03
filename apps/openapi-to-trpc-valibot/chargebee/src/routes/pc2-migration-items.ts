import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Pc2MigrationApplicableItemSchema, Pc2MigrationItemSchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationItemsRouter = t.router({
  getPc2MigrationItemsPc2MigrationItemId: t.procedure
    .input(v.object({ 'pc2-migration-item-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          pc2_migration_item: v.pipe(
            Pc2MigrationItemSchema,
            v.description('Resource object representing pc2_migration_item'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemsPc2MigrationItemId: t.procedure
    .input(v.object({ 'pc2-migration-item-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          pc2_migration_item: v.pipe(
            Pc2MigrationItemSchema,
            v.description('Resource object representing pc2_migration_item'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationItemsPc2MigrationItemIdDelete: t.procedure
    .input(v.object({ 'pc2-migration-item-id': v.string() }))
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
  getPc2MigrationItems: t.procedure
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
        pc2_migration_item_family: v.pipe(
          v.partial(
            v.object({
              pc2_migration_id: v.pipe(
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
            }),
          ),
          v.description('Parameters for pc2_migration_item_family'),
          v.metadata({ examples: [null], deprecated: false }),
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
                  pc2_migration_item: v.pipe(
                    Pc2MigrationItemSchema,
                    v.description('Resource object representing pc2_migration_item'),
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
  postPc2MigrationItems: t.procedure
    .output(
      v.pipe(
        v.object({
          pc2_migration_item: v.pipe(
            Pc2MigrationItemSchema,
            v.description('Resource object representing pc2_migration_item'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationItemsApplicableItems: t.procedure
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
        is_recurring: v.pipe(
          v.partial(
            v.object({
              is: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: [null] })),
            }),
          ),
          v.metadata({ examples: [null], deprecated: false }),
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
                  pc2_migration_applicable_item: v.pipe(
                    Pc2MigrationApplicableItemSchema,
                    v.description('Resource object representing pc2_migration_applicable_item'),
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
