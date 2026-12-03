import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOrders = os
  .route({
    method: 'GET',
    path: '/orders',
    tags: ['Orders'],
    summary: 'List of Orders',
    description: 'Retrieve many orders at once',
  })
  .input(
    type({
      fromDate: type('string'),
      toDate: type('string'),
      'merchantIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'warehouseIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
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
      'hydrate?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'integrator' | 'lineItems' | 'trackingNumbers.carrier'").array(),
        ),
      ),
    }),
  )
  .output(
    type(Paths1ordersPostResponses201ContentApplication1jsonSchema)
      .or(
        type(Paths1ordersPostResponses201ContentApplication1jsonSchema)
          .and(
            type({
              'integrator?': type('string').describe(''),
              'lineItems?': type(
                type({
                  'id?': 'number.integer',
                  'inventoryDetails?': type(
                    type({
                      'expirationDate?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                      'lotNum?': 'string',
                      'quantity?': 'number.integer',
                      'serialNum?': 'string',
                    }),
                  ).array(),
                  'lineDetails?': type({
                    'description?': 'string',
                    'externalSku?': 'string',
                    'id?': 'number.integer',
                    'name?': 'string',
                    'totalQuantity?': 'number.integer',
                  }),
                  'requestedSkuData?': type({
                    'declaredValue?': type('string').and(/^[0-9.]+$/),
                    'id?': 'number.integer',
                    'quantity?': 'number.integer',
                    'sku?': 'string',
                  }),
                }).describe(''),
              ).array(),
              'trackingNumbers?': type(
                type({
                  'carrier?': type({
                    'canReprintPostage?': 'boolean',
                    'enabled?': 'boolean',
                    id: 'number.integer',
                    'includePeripherals?': 'boolean',
                    'internalRatesOnly?': 'boolean',
                    name: 'string',
                    'requiresDimensions?': 'boolean',
                    symbol: 'string',
                  }),
                }),
              ).array(),
            }),
          )
          .describe(
            'Requires hydrate to be set in the request and the corresponding node will be filled.',
          ),
      )
      .describe('Standard Order Response or a Hydrated Response'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrders = os
  .route({
    method: 'POST',
    path: '/orders',
    tags: ['Orders'],
    summary: 'New Order',
    description:
      "Error Notes&#58;\n* When `409 Conflict` is a 'Duplicate Order' the `context` will include the FDC `id`, see samples.\n",
    successStatus: 201,
    successDescription: 'Order Created',
  })
  .input(
    type({
      'integrator?': type
        .enumerated(
          '1ShoppingCart',
          '3dCart',
          'AdobeBC',
          'AmazonAU',
          'AmazonEU',
          'AmazonNA',
          'BigCommerce',
          'BrandBoom',
          'BrightPearl',
          'BuyGoods',
          'Celery',
          'ChannelAdvisor',
          'Clickbank',
          'CommerceHub',
          'Custom',
          'Demandware',
          'Ebay',
          'Ecwid',
          'Etsy',
          'FoxyCart',
          'Goodsie',
          'Infusionsoft',
          'Konnektive',
          'LimeLight',
          'Linio',
          'Linnworks',
          'Magento',
          'Netsuite',
          'NewEgg',
          'Nexternal',
          'NuOrder',
          'Opencart',
          'OrderWave',
          'osCommerce1',
          'Overstock',
          'PayPal',
          'PrestaShop',
          'Pricefalls',
          'Quickbooks',
          'Rakuten',
          'Sears',
          'Sellbrite',
          'SellerCloud',
          'Shipstation',
          'Shopify',
          'Skubana',
          'SolidCommerce',
          'SparkPay',
          'SpreeCommerce',
          'spsCommerce',
          'StitchLabs',
          'StoneEdge',
          'TradeGecko',
          'UltraCart',
          'Volusion',
          'VTEX',
          'Walmart',
          'WooCommerce',
          'Yahoo',
        )
        .describe(
          'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
        ),
      items: type(
        type({
          declaredValue: type('string')
            .and(/^[0-9.]+$/)
            .describe(
              'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
            ),
          quantity: 'number.integer >= 1',
          sku: 'string',
        }),
      ).array(),
      'merchantId?': type('number.integer').describe(
        'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
      ),
      merchantOrderId: type('string').describe('Unique ID provided by the merchant'),
      'notes?': 'string',
      recipient: type({
        address1: type('string').describe('Address Line 1'),
        'address2?': type('string').describe('Address Line 2'),
        addressLocality: type('string').describe('City'),
        addressRegion: type('string').describe('Province / State'),
        'companyName?': 'string',
        country: type('string').describe(
          'Country, for best results please provide the two character ISO code',
        ),
        email: type('string').describe('Email, required for international shipments'),
        firstName: 'string',
        lastName: 'string',
        phone: type('string').describe('Phone number, required for international shipments'),
        'postalCode?': type('string').describe('Postal Code / Zip'),
      }),
      shippingMethod: type('string').describe(
        'Custom for you, it will be mapped to an actual method within the OMS UI',
      ),
      'warehouse?': type({ 'id?': 'number.integer' }).describe(
        'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
      ),
    }),
  )
  .output(
    type({
      currentStatus: type({
        'createdBy?':
          Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('DateTime of Status Event'),
        id: 'number.integer',
        'reason?': type('string').describe('Explanation for status'),
        'status?': type({
          'actionRequiredBy?': type({
            'id?': 'number.integer',
            'name?': type('string').describe(
              'Human readable description of responsible party to resolve the issue',
            ),
          }).describe('Responsibility for resolving this issue'),
          code: type('string')
            .and(/^\d{6}$/)
            .describe('Code, see [status codes](#section/Getting-Started/Status-Codes)'),
          'detail?': 'string',
          detailCode: type('string').and(/^\d{2}$/),
          'id?': type('number.integer').describe('Depricated, use code instead'),
          'isClosed?': type('boolean').describe(
            'Depricated, does this status event close the order',
          ),
          'name?': type('string').describe('Depricated, use stage/state instead'),
          'reason?': type('string').describe('Depricated'),
          stage: type({ 'code?': 'string', 'name?': 'string' }),
          state: type({ 'code?': 'string', 'name?': 'string' }),
        }),
      }),
      'departDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('DateTime order departed an FDC warehouse'),
      'dispatchDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('DateTime order was dispatched for fulfillment by FDC'),
      id: type('number.integer').describe('FDC ID for this order'),
      merchant: type({
        id: 'number.integer',
        name: type('string').describe('Merchant Company Name'),
      }),
      merchantOrderId: type('string').describe('Merchant provided ID'),
      merchantShippingMethod: type('string').describe('Requested ship method'),
      originalConsignee: type({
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
      'parentOrder?': type({
        'id?': type('number.integer').describe('Reference to parent `id` if order was grouped'),
      }),
      'purchaseOrderNum?': type('string').describe('Merchant provided PO#'),
      recordedOn: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('DateTime order was recorded by FDC'),
      'trackingNumbers?': type(
        type({
          'barcodeScanValue?': type('string').describe(
            'The computer readable alternative to the human readable',
          ),
          'carrier?': type({ id: 'number.integer' }),
          'value?': type('string').describe(
            'The human readable tracking number recipients (consignee) expect',
          ),
        }),
      ).array(),
      validatedConsignee:
        Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
      'warehouse?': type({ id: 'number.integer' }).describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersId = os
  .route({
    method: 'GET',
    path: '/orders/{id}',
    tags: ['Orders'],
    summary: 'Order Details',
    description:
      'For the fastest results use the FDC provided `id` however you can use your `merchantOrderId` as the `id`.',
    successDescription: 'Order Found',
  })
  .input(
    type({
      id: type('string'),
      'merchantId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hydrate?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'integrator' | 'lineItems' | 'trackingNumbers.carrier'").array(),
        ),
      ),
    }),
  )
  .output(Paths1ordersGetResponses200ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrdersId = os
  .route({
    method: 'DELETE',
    path: '/orders/{id}',
    tags: ['Orders'],
    summary: 'Cancel an Order',
    description: 'Request an order is canceled to prevent shipment.',
    successDescription: 'Your order was successfully canceled',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(Paths1ordersPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersIdShip = os
  .route({
    method: 'PUT',
    path: '/orders/{id}/ship',
    tags: ['Partners'],
    summary: 'Ship an Order',
    description:
      'Note, this API is used to update orders and is reserved for our shipping partners.',
    successDescription: 'Order Found',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      trackingNumber: type('string').describe('Tracking number of package'),
      'weightOverride?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Override predicted weight of package'),
    }),
  )
  .output(Paths1ordersPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersIdStatus = os
  .route({
    method: 'PUT',
    path: '/orders/{id}/status',
    tags: ['Partners'],
    summary: 'Update Order Status',
    description:
      'Note, this API is used to update orders and is reserved for our shipping partners.',
    successDescription: 'Order Found',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      reason: type('string').describe('Human-readable description'),
      status: type({ code: type('string').and(/^\d{6}$/) }),
    }),
  )
  .output(Paths1ordersPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
