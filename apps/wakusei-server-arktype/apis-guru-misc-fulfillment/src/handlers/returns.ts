import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      fromDate: type('string'),
      toDate: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    }),
  )
  .output(
    type({
      'data?': type(
        type({
          'comments?': 'string | null',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          createdBy:
            Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
          id: 'number.integer',
          'order?': type(
            type({
              'id?': 'number.integer',
              'merchantId?': 'number.integer',
              'merchantOrderId?': 'string',
            }),
          ).or('null'),
          reason: type({ id: 'number.integer', title: 'string' }),
          'returnedBy?': 'string',
          'rmaItems?': type(
            type({
              'comments?': 'string | null',
              'id?': 'number.integer',
              'item?': type({ 'id?': 'number.integer', 'sku?': 'string' }),
              'nonRestockedReason?': type(type({ 'id?': 'number.integer', 'title?': 'string' })).or(
                'null',
              ),
              'quantityExpected?': 'number.integer | null',
              'quantityRestocked?': 'number.integer',
              'quantityReturned?': 'number.integer',
              'quantityShipped?': 'number.integer',
            }),
          ).array(),
          'rmaNumber?': 'string | null',
          status: type({ id: 'number.integer', title: 'string' }),
          updatedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          updatedBy: type({ id: 'number.integer' }),
        }),
      ).array(),
      'meta?': type({
        'pagination?': type({
          'count?': type('number.integer').describe(
            'Count of records returned in response, this will be equal to or less then the limit parameter',
          ),
          'currentPage?': type('number.integer').describe(
            'Current page of the response, this will match the page parameter',
          ),
          'total?': type('number.integer').describe('Total number of records available to request'),
          'totalPages?': type('number.integer').describe(
            'Total number of pages available to request',
          ),
        }),
      }),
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
    type({
      items: type(type({ quantityExpected: 'number.integer >= 1', sku: 'string' })).array(),
      'merchantOrderId?': 'string',
      recipient: Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
      rmaNumber: 'string',
    }),
  )
  .output(
    type({
      items: type(type({ quantityExpected: 'number.integer >= 1', sku: 'string' })).array(),
      'merchantOrderId?': 'string',
      recipient: type({
        address1: 'string',
        'address2?': 'string',
        addressLocality: type('string').describe('City'),
        addressRegion: type('string').describe('Province / State'),
        'companyName?': 'string',
        country: type('string').describe('Ideally provide the two character ISO code'),
        'email?': 'string',
        firstName: 'string',
        id: 'number.integer',
        'iso?': type({
          'id?': 'number.integer',
          'iso2?': type('string')
            .and(/[A-Z]{2}/)
            .describe('Two character ISO code'),
          'name?': type('string').describe('Country Name'),
        }),
        lastName: 'string',
        'phone?': 'string',
        postalCode: type('string').describe('Postal Code / Zip'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBy?':
          Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
      }).describe(''),
      rmaNumber: 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
