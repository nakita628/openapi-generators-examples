import { os } from '@orpc/server'
import * as v from 'valibot'

export const getInventory = os
  .route({
    method: 'GET',
    path: '/inventory',
    tags: ['Inventory'],
    summary: 'List of Item Inventories',
    description:
      'Retrieve inventory for one or more items. This API requires elevated permissions, please speak to your success manager.',
    successDescription: 'Found Inventory',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '80',
          ),
          v.metadata({ default: 80 }),
        ),
      ),
      merchantIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      warehouseIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      externalSkuNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              item: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('FDC ID for this Item'),
                    ),
                    skuReference: v.pipe(
                      v.string(),
                      v.description('Sku reference name for this item'),
                    ),
                  }),
                ),
                v.description('Item this inventory data is based on'),
              ),
              merchant: v.pipe(
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('Merchants name for this item')),
                  }),
                ),
                v.description('Merchant that owns this item'),
              ),
              quantity: v.partial(
                v.object({
                  total: v.partial(
                    v.object({
                      availableToPromise: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of items that are available to be used in an order'),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
        meta: v.partial(
          v.object({
            pagination: v.partial(
              v.object({
                count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Count of records returned in response, this will be equal to or less then the limit parameter',
                  ),
                ),
                currentPage: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Current page of the response, this will match the page parameter'),
                ),
                total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of records available to request'),
                ),
                totalPages: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of pages available to request'),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
