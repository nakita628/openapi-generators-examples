import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      fromDate: v.string(),
      toDate: v.string(),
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
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(
          v.object({
            comments: v.optional(v.nullable(v.string())),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            createdBy: v.lazy(
              () =>
                Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
            ),
            id: v.pipe(v.number(), v.integer()),
            order: v.optional(
              v.nullable(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    merchantId: v.pipe(v.number(), v.integer()),
                    merchantOrderId: v.string(),
                  }),
                ),
              ),
            ),
            reason: v.object({ id: v.pipe(v.number(), v.integer()), title: v.string() }),
            returnedBy: v.optional(v.string()),
            rmaItems: v.optional(
              v.array(
                v.partial(
                  v.object({
                    comments: v.nullable(v.string()),
                    id: v.pipe(v.number(), v.integer()),
                    item: v.partial(
                      v.object({ id: v.pipe(v.number(), v.integer()), sku: v.string() }),
                    ),
                    nonRestockedReason: v.nullable(
                      v.partial(
                        v.object({ id: v.pipe(v.number(), v.integer()), title: v.string() }),
                      ),
                    ),
                    quantityExpected: v.nullable(v.pipe(v.number(), v.integer())),
                    quantityRestocked: v.pipe(v.number(), v.integer()),
                    quantityReturned: v.pipe(v.number(), v.integer()),
                    quantityShipped: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            ),
            rmaNumber: v.optional(v.nullable(v.string())),
            status: v.object({ id: v.pipe(v.number(), v.integer()), title: v.string() }),
            updatedAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            updatedBy: v.object({ id: v.pipe(v.number(), v.integer()) }),
          }),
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
    v.object({
      items: v.array(
        v.object({
          quantityExpected: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.metadata({ examples: [1] }),
          ),
          sku: v.string(),
        }),
      ),
      merchantOrderId: v.optional(v.string()),
      recipient: v.lazy(
        () => Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
      ),
      rmaNumber: v.string(),
    }),
  )
  .output(
    v.object({
      items: v.array(
        v.object({
          quantityExpected: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.metadata({ examples: [1] }),
          ),
          sku: v.string(),
        }),
      ),
      merchantOrderId: v.optional(v.string()),
      recipient: v.pipe(
        v.object({
          address1: v.string(),
          address2: v.optional(v.string()),
          addressLocality: v.pipe(v.string(), v.description('City')),
          addressRegion: v.pipe(v.string(), v.description('Province / State')),
          companyName: v.optional(v.string()),
          country: v.pipe(v.string(), v.description('Ideally provide the two character ISO code')),
          email: v.optional(v.string()),
          firstName: v.string(),
          id: v.pipe(v.number(), v.integer()),
          iso: v.optional(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                iso2: v.pipe(
                  v.pipe(v.string(), v.regex(/[A-Z]{2}/)),
                  v.description('Two character ISO code'),
                ),
                name: v.pipe(v.string(), v.description('Country Name')),
              }),
            ),
          ),
          lastName: v.string(),
          phone: v.optional(v.string()),
          postalCode: v.pipe(v.string(), v.description('Postal Code / Zip')),
          updatedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBy: v.optional(
            v.lazy(
              () =>
                Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
            ),
          ),
        }),
        v.description(''),
      ),
      rmaNumber: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
