import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getAccounting: oc
    .route({
      method: 'GET',
      path: '/accounting',
      tags: ['Accounting'],
      summary: 'List Order Accounting',
      description: 'Retrieves accounting activity during the queried timespan.',
      successDescription: 'Accounting',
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
        orderIds: v.optional(
          v.pipe(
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
        hydrate: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('items')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(
            v.partial(
              v.object({
                fees: v.partial(
                  v.object({
                    box: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    envelope: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    fulfillment: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    insert: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    kitting: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    picking: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    postage: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    print: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                    total: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description(''),
                    ),
                  }),
                ),
                itemCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of items accounted for'),
                ),
                items: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.number(), v.integer(), v.minValue(1)),
                      name: v.string(),
                      quantity: v.pipe(v.number(), v.integer(), v.minValue(1)),
                      wmsItemId: v.string(),
                    }),
                  ),
                ),
                merchant: v.partial(
                  v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    name: v.pipe(v.string(), v.description('Name of the merchant')),
                  }),
                ),
                order: v.partial(
                  v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('FDC order id')),
                    invoiceDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description('Date of the order when it was recorded by accounting.'),
                    ),
                    merchantOrderId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Merchant order id'),
                    ),
                    recordedDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description('Date of the order when it was initially received.'),
                    ),
                  }),
                ),
                warehouse: v.partial(
                  v.object({
                    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
                    shortName: v.pipe(v.string(), v.description('Name of the merchant')),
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
                    v.description(
                      'Current page of the response, this will match the page parameter',
                    ),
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
    ),
  getInventory: oc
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
                          v.description(
                            'Number of items that are available to be used in an order',
                          ),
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
                    v.description(
                      'Current page of the response, this will match the page parameter',
                    ),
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
    ),
  postOauthAccessToken: oc
    .route({
      method: 'POST',
      path: '/oauth/access_token',
      tags: ['Auth'],
      summary: 'Generate an Access Token',
      description:
        'By default tokens are valid for 7 days while refresh tokens are valid for 30 days. If your `grant_type` is "password" include the `username` and `password`, if however your `grant_type` is "refresh_token" the username/password are not required, instead set the `refresh_token`',
      successDescription: 'Authorized',
    })
    .input(
      v.union([
        v.intersect([
          v.object({
            password: v.pipe(v.string(), v.description('')),
            username: v.pipe(v.string(), v.description('')),
          }),
          v.object({
            client_id: v.pipe(v.string(), v.description('Id and secret provided by FDC')),
            client_secret: v.string(),
            grant_type: v.pipe(
              v.picklist(['password', 'refresh_token']),
              v.description("Indicates how you're authenticating your request"),
            ),
            scope: v.pipe(
              v.optional(v.literal('oms'), 'oms'),
              v.description('Currently limited to Order Management System'),
            ),
          }),
        ]),
        v.intersect([
          v.object({
            refresh_token: v.pipe(
              v.string(),
              v.description(
                'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
              ),
            ),
          }),
          v.lazy(
            () => Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
          ),
        ]),
      ]),
    )
    .output(
      v.object({
        access_token: v.optional(v.string()),
        expires_in: v.optional(v.pipe(v.number(), v.integer())),
        refresh_token: v.optional(v.string()),
        token_type: v.optional(v.string(), 'Bearer'),
      }),
    ),
  getOrders: oc
    .route({
      method: 'GET',
      path: '/orders',
      tags: ['Orders'],
      summary: 'List of Orders',
      description: 'Retrieve many orders at once',
    })
    .input(
      v.object({
        fromDate: v.string(),
        toDate: v.string(),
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
        hydrate: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.union([
          Paths1ordersPostResponses201ContentApplication1jsonSchema,
          v.pipe(
            v.intersect([
              Paths1ordersPostResponses201ContentApplication1jsonSchema,
              v.partial(
                v.object({
                  integrator: v.pipe(v.string(), v.description('')),
                  lineItems: v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(v.number(), v.integer()),
                          inventoryDetails: v.array(
                            v.partial(
                              v.object({
                                expirationDate: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                lotNum: v.string(),
                                quantity: v.pipe(v.number(), v.integer()),
                                serialNum: v.string(),
                              }),
                            ),
                          ),
                          lineDetails: v.partial(
                            v.object({
                              description: v.string(),
                              externalSku: v.string(),
                              id: v.pipe(v.number(), v.integer()),
                              name: v.string(),
                              totalQuantity: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                          requestedSkuData: v.partial(
                            v.object({
                              declaredValue: v.pipe(v.string(), v.regex(/^[0-9.]+$/)),
                              id: v.pipe(v.number(), v.integer()),
                              quantity: v.pipe(v.number(), v.integer()),
                              sku: v.string(),
                            }),
                          ),
                        }),
                      ),
                      v.description(''),
                    ),
                  ),
                  trackingNumbers: v.array(
                    v.partial(
                      v.object({
                        carrier: v.object({
                          canReprintPostage: v.optional(v.boolean()),
                          enabled: v.optional(v.boolean()),
                          id: v.pipe(v.number(), v.integer()),
                          includePeripherals: v.optional(v.boolean()),
                          internalRatesOnly: v.optional(v.boolean()),
                          name: v.string(),
                          requiresDimensions: v.optional(v.boolean()),
                          symbol: v.string(),
                        }),
                      }),
                    ),
                  ),
                }),
              ),
            ]),
            v.description(
              'Requires hydrate to be set in the request and the corresponding node will be filled.',
            ),
          ),
        ]),
        v.description('Standard Order Response or a Hydrated Response'),
      ),
    ),
  postOrders: oc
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
      v.object({
        integrator: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
            ),
          ),
        ),
        items: v.array(
          v.object({
            declaredValue: v.pipe(
              v.pipe(v.string(), v.regex(/^[0-9.]+$/)),
              v.description(
                'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
              ),
              v.metadata({ examples: ['129.99'] }),
            ),
            quantity: v.pipe(v.number(), v.integer(), v.minValue(1)),
            sku: v.string(),
          }),
        ),
        merchantId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
            ),
          ),
        ),
        merchantOrderId: v.pipe(v.string(), v.description('Unique ID provided by the merchant')),
        notes: v.optional(v.string()),
        recipient: v.object({
          address1: v.pipe(v.string(), v.description('Address Line 1')),
          address2: v.optional(v.pipe(v.string(), v.description('Address Line 2'))),
          addressLocality: v.pipe(v.string(), v.description('City')),
          addressRegion: v.pipe(v.string(), v.description('Province / State')),
          companyName: v.optional(v.string()),
          country: v.pipe(
            v.string(),
            v.description('Country, for best results please provide the two character ISO code'),
          ),
          email: v.pipe(v.string(), v.description('Email, required for international shipments')),
          firstName: v.string(),
          lastName: v.string(),
          phone: v.pipe(
            v.string(),
            v.description('Phone number, required for international shipments'),
          ),
          postalCode: v.optional(v.pipe(v.string(), v.description('Postal Code / Zip'))),
        }),
        shippingMethod: v.pipe(
          v.string(),
          v.description('Custom for you, it will be mapped to an actual method within the OMS UI'),
          v.metadata({ examples: ['Ground'] }),
        ),
        warehouse: v.optional(
          v.pipe(
            v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
            v.description(
              'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        currentStatus: v.object({
          createdBy: v.optional(
            v.lazy(
              () =>
                Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
            ),
          ),
          date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('DateTime of Status Event'),
            ),
          ),
          id: v.pipe(v.number(), v.integer()),
          reason: v.optional(v.pipe(v.string(), v.description('Explanation for status'))),
          status: v.optional(
            v.object({
              actionRequiredBy: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(v.number(), v.integer()),
                      name: v.pipe(
                        v.string(),
                        v.description(
                          'Human readable description of responsible party to resolve the issue',
                        ),
                      ),
                    }),
                  ),
                  v.description('Responsibility for resolving this issue'),
                ),
              ),
              code: v.pipe(
                v.pipe(v.string(), v.regex(/^\d{6}$/)),
                v.description('Code, see [status codes](#section/Getting-Started/Status-Codes)'),
              ),
              detail: v.optional(v.string()),
              detailCode: v.pipe(v.string(), v.regex(/^\d{2}$/)),
              id: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Depricated, use code instead'),
                ),
              ),
              isClosed: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Depricated, does this status event close the order'),
                ),
              ),
              name: v.optional(
                v.pipe(v.string(), v.description('Depricated, use stage/state instead')),
              ),
              reason: v.optional(v.pipe(v.string(), v.description('Depricated'))),
              stage: v.partial(v.object({ code: v.string(), name: v.string() })),
              state: v.partial(v.object({ code: v.string(), name: v.string() })),
            }),
          ),
        }),
        departDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('DateTime order departed an FDC warehouse'),
          ),
        ),
        dispatchDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('DateTime order was dispatched for fulfillment by FDC'),
          ),
        ),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('FDC ID for this order')),
        merchant: v.object({
          id: v.pipe(v.number(), v.integer()),
          name: v.pipe(v.string(), v.description('Merchant Company Name')),
        }),
        merchantOrderId: v.pipe(v.string(), v.description('Merchant provided ID')),
        merchantShippingMethod: v.pipe(v.string(), v.description('Requested ship method')),
        originalConsignee: v.pipe(
          v.object({
            address1: v.string(),
            address2: v.optional(v.string()),
            addressLocality: v.pipe(v.string(), v.description('City')),
            addressRegion: v.pipe(v.string(), v.description('Province / State')),
            companyName: v.optional(v.string()),
            country: v.pipe(
              v.string(),
              v.description('Ideally provide the two character ISO code'),
            ),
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
        parentOrder: v.optional(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Reference to parent `id` if order was grouped'),
              ),
            }),
          ),
        ),
        purchaseOrderNum: v.optional(v.pipe(v.string(), v.description('Merchant provided PO#'))),
        recordedOn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('DateTime order was recorded by FDC'),
        ),
        trackingNumbers: v.optional(
          v.array(
            v.partial(
              v.object({
                barcodeScanValue: v.pipe(
                  v.string(),
                  v.description('The computer readable alternative to the human readable'),
                  v.metadata({ deprecated: true }),
                ),
                carrier: v.object({ id: v.pipe(v.number(), v.integer()) }),
                value: v.pipe(
                  v.string(),
                  v.description('The human readable tracking number recipients (consignee) expect'),
                ),
              }),
            ),
          ),
        ),
        validatedConsignee: v.lazy(
          () =>
            Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
        ),
        warehouse: v.optional(
          v.pipe(v.object({ id: v.pipe(v.number(), v.integer()) }), v.description('')),
        ),
      }),
    ),
  getOrdersId: oc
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
      v.object({
        id: v.string(),
        merchantId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        hydrate: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          ),
        ),
      }),
    )
    .output(Paths1ordersGetResponses200ContentApplication1jsonSchema),
  deleteOrdersId: oc
    .route({
      method: 'DELETE',
      path: '/orders/{id}',
      tags: ['Orders'],
      summary: 'Cancel an Order',
      description: 'Request an order is canceled to prevent shipment.',
      successDescription: 'Your order was successfully canceled',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(Paths1ordersPostResponses201ContentApplication1jsonSchema),
  putOrdersIdShip: oc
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        trackingNumber: v.pipe(v.string(), v.description('Tracking number of package')),
        weightOverride: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Override predicted weight of package'),
          ),
        ),
      }),
    )
    .output(Paths1ordersPostResponses201ContentApplication1jsonSchema),
  putOrdersIdStatus: oc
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        reason: v.pipe(v.string(), v.description('Human-readable description')),
        status: v.object({ code: v.pipe(v.string(), v.regex(/^\d{6}$/)) }),
      }),
    )
    .output(Paths1ordersPostResponses201ContentApplication1jsonSchema),
  getReturns: oc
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
                    v.description(
                      'Current page of the response, this will match the page parameter',
                    ),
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
    ),
  putReturns: oc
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
            country: v.pipe(
              v.string(),
              v.description('Ideally provide the two character ISO code'),
            ),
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
    ),
  getTrack: oc
    .route({
      method: 'GET',
      path: '/track',
      tags: ['Tracking'],
      summary: 'Tracking',
      description:
        'Get uniformed tracking events for any package, this response is carrier independent. Please note, an API Key is required for throttling purposes, please contact your success manager for details.',
    })
    .input(v.object({ trackingNumber: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            destination: v.lazy(
              () => Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
            ),
            fdcOrderId: v.pipe(v.number(), v.integer()),
            firstCheckedDateTime: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            firstTransitEvent: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            lastCheckedDateTime: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            lastUpdatedDateTime: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            origin: v.pipe(
              v.object({
                bbox: v.optional(v.array(v.any())),
                centerline: v.optional(
                  v.lazy(
                    () =>
                      Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometry,
                  ),
                ),
                geometry: v.pipe(
                  v.object({
                    coordinates: v.union([
                      v.array(
                        v.lazy(
                          () =>
                            Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometryPropertiesCoordinatesOneOf1,
                        ),
                      ),
                      v.array(v.number()),
                    ]),
                    type: v.pipe(
                      v.picklist([
                        'Point',
                        'LineString',
                        'Polygon',
                        'MultiPoint',
                        'MultiLineString',
                        'MultiPolygon',
                      ]),
                      v.description('the geometry type'),
                      v.metadata({ examples: ['Point'] }),
                    ),
                  }),
                  v.description('GeoJSon geometry'),
                  v.metadata({
                    externalDocs: { url: 'http://geojson.org/geojson-spec.html#geometry-objects' },
                  }),
                ),
                id: v.optional(v.pipe(v.number(), v.integer())),
                properties: v.partial(v.object({ name: v.string() })),
                title: v.optional(v.string()),
                type: v.pipe(v.literal('Feature'), v.metadata({ examples: ['Feature'] })),
              }),
              v.description('GeoJSon Feature'),
              v.metadata({
                externalDocs: { url: 'https://tools.ietf.org/html/rfc7946#section-3.2' },
              }),
            ),
            status: v.string(),
            statusCategoryCode: v.pipe(v.number(), v.integer()),
            statusDateTime: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            statusMessage: v.string(),
            trackedEvents: v.array(
              v.partial(
                v.object({
                  eventCategory: v.string(),
                  eventCategoryCode: v.pipe(v.number(), v.integer()),
                  eventDateTime: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  eventLocation: v.lazy(
                    () => Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                  ),
                  eventSource: v.pipe(
                    v.picklist(['carrier', 'internal']),
                    v.metadata({ examples: ['carrier'] }),
                  ),
                  eventStatus: v.string(),
                }),
              ),
            ),
            trackingNumber: v.partial(
              v.object({
                barcodeScanValue: v.pipe(
                  v.string(),
                  v.description('The computer readable alternative to the human readable'),
                  v.metadata({ deprecated: true }),
                ),
                carrier: v.object({ id: v.pipe(v.number(), v.integer()) }),
                value: v.pipe(
                  v.string(),
                  v.description('The human readable tracking number recipients (consignee) expect'),
                ),
              }),
            ),
          }),
        ),
        v.description(''),
      ),
    ),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['Users'],
      summary: 'About Me',
      description:
        "Returns the user profile of the access token's owner. This could be useful if managing multiple accounts or confirming validity of a token.",
      successDescription: 'User',
    })
    .output(
      v.pipe(
        v.object({
          apiKey: v.optional(
            v.pipe(v.string(), v.description('Depricated'), v.metadata({ deprecated: true })),
          ),
          contactInfo: v.optional(
            v.pipe(
              v.object({
                apiKey: v.optional(
                  v.pipe(v.string(), v.description('Depricated'), v.metadata({ deprecated: true })),
                ),
                contactInfo: v.optional(
                  v.lazy(
                    () =>
                      Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
                  ),
                ),
                createDate: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                deptLeader: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
                id: v.pipe(v.number(), v.integer()),
                merchant: v.optional(v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))),
                name: v.optional(v.string()),
                status: v.optional(v.boolean()),
                updatedAt: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                updatedBy: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                username: v.optional(v.string()),
              }),
              v.description(''),
            ),
          ),
          createDate: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          deptLeader: v.optional(v.pipe(v.boolean(), v.metadata({ deprecated: true }))),
          id: v.pipe(v.number(), v.integer()),
          merchant: v.optional(v.partial(v.object({ id: v.pipe(v.number(), v.integer()) }))),
          name: v.optional(v.string()),
          status: v.optional(v.boolean()),
          updatedAt: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBy: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          username: v.optional(v.string()),
        }),
        v.description(''),
      ),
    ),
}
