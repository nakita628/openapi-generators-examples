import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(80)
        .exactOptional(),
      merchantIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
      warehouseIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
      externalSkuNames: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z
        .array(
          z.object({
            item: z
              .object({
                id: z.int().meta({ description: 'FDC ID for this Item' }).exactOptional(),
                skuReference: z
                  .string()
                  .meta({ description: 'Sku reference name for this item' })
                  .exactOptional(),
              })
              .meta({ description: 'Item this inventory data is based on' })
              .exactOptional(),
            merchant: z
              .object({
                name: z
                  .string()
                  .meta({ description: 'Merchants name for this item' })
                  .exactOptional(),
              })
              .meta({ description: 'Merchant that owns this item' })
              .exactOptional(),
            quantity: z
              .object({
                total: z
                  .object({
                    availableToPromise: z
                      .int()
                      .meta({
                        description: 'Number of items that are available to be used in an order',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      meta: z
        .object({
          pagination: z
            .object({
              count: z
                .int()
                .meta({
                  description:
                    'Count of records returned in response, this will be equal to or less then the limit parameter',
                })
                .exactOptional(),
              currentPage: z
                .int()
                .meta({
                  description: 'Current page of the response, this will match the page parameter',
                })
                .exactOptional(),
              total: z
                .int()
                .meta({ description: 'Total number of records available to request' })
                .exactOptional(),
              totalPages: z
                .int()
                .meta({ description: 'Total number of pages available to request' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
