import { os } from '@orpc/server'
import * as z from 'zod'

export const getReturns = os
  .route({
    method: 'GET',
    path: '/returns',
    tags: ['Returns'],
    summary: 'List Returns',
    description:
      'Retrieves summary return activity during the queried timespan. Although return knowledge can be learned from `GET /orders/{id}` it can take an unknown amount of time for an order that is refused or undeliverable to return to an FDC facility. Instead we recommend regularly querying this API.',
    successDescription: 'Returns',
  })
  .input(
    z.object({
      fromDate: z.string(),
      toDate: z.string(),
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
    }),
  )
  .output(
    z.object({
      data: z
        .array(
          z.object({
            comments: z.string().nullable().exactOptional(),
            createdAt: z.iso.datetime({ offset: true }),
            createdBy: z.lazy(
              () =>
                Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
            ),
            id: z.int(),
            order: z
              .object({
                id: z.int().exactOptional(),
                merchantId: z.int().exactOptional(),
                merchantOrderId: z.string().exactOptional(),
              })
              .nullable()
              .exactOptional(),
            reason: z.object({ id: z.int(), title: z.string() }),
            returnedBy: z.string().exactOptional(),
            rmaItems: z
              .array(
                z.object({
                  comments: z.string().nullable().exactOptional(),
                  id: z.int().exactOptional(),
                  item: z
                    .object({ id: z.int().exactOptional(), sku: z.string().exactOptional() })
                    .exactOptional(),
                  nonRestockedReason: z
                    .object({ id: z.int().exactOptional(), title: z.string().exactOptional() })
                    .nullable()
                    .exactOptional(),
                  quantityExpected: z.int().nullable().exactOptional(),
                  quantityRestocked: z.int().exactOptional(),
                  quantityReturned: z.int().exactOptional(),
                  quantityShipped: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
            rmaNumber: z.string().nullable().exactOptional(),
            status: z.object({ id: z.int(), title: z.string() }),
            updatedAt: z.iso.datetime({ offset: true }),
            updatedBy: z.object({ id: z.int() }),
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

export const putReturns = os
  .route({
    method: 'PUT',
    path: '/returns',
    tags: ['Returns'],
    summary: 'Inform us of an RMA',
    description: 'Inform FDC of an expected return.',
    successStatus: 201,
    successDescription: 'RMA Created',
  })
  .input(
    z.object({
      items: z.array(
        z.object({
          quantityExpected: z
            .int()
            .min(1)
            .meta({ examples: [1] }),
          sku: z.string(),
        }),
      ),
      merchantOrderId: z.string().exactOptional(),
      recipient: z.lazy(
        () => Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
      ),
      rmaNumber: z.string(),
    }),
  )
  .output(
    z.object({
      items: z.array(
        z.object({
          quantityExpected: z
            .int()
            .min(1)
            .meta({ examples: [1] }),
          sku: z.string(),
        }),
      ),
      merchantOrderId: z.string().exactOptional(),
      recipient: z
        .object({
          address1: z.string(),
          address2: z.string().exactOptional(),
          addressLocality: z.string().meta({ description: 'City' }),
          addressRegion: z.string().meta({ description: 'Province / State' }),
          companyName: z.string().exactOptional(),
          country: z.string().meta({ description: 'Ideally provide the two character ISO code' }),
          email: z.string().exactOptional(),
          firstName: z.string(),
          id: z.int(),
          iso: z
            .object({
              id: z.int().exactOptional(),
              iso2: z
                .string()
                .regex(/[A-Z]{2}/)
                .meta({ description: 'Two character ISO code' })
                .exactOptional(),
              name: z.string().meta({ description: 'Country Name' }).exactOptional(),
            })
            .exactOptional(),
          lastName: z.string(),
          phone: z.string().exactOptional(),
          postalCode: z.string().meta({ description: 'Postal Code / Zip' }),
          updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
          updatedBy: z
            .lazy(
              () =>
                Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
            )
            .exactOptional(),
        })
        .meta({ description: '' }),
      rmaNumber: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
