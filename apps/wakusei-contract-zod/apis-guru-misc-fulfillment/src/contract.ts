import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        fromDate: z.string(),
        toDate: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(80)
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
        orderIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        hydrate: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('items')),
        ),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              fees: z
                .object({
                  box: z.float32().meta({ description: '' }).exactOptional(),
                  envelope: z.float32().meta({ description: '' }).exactOptional(),
                  fulfillment: z.float32().meta({ description: '' }).exactOptional(),
                  insert: z.float32().meta({ description: '' }).exactOptional(),
                  kitting: z.float32().meta({ description: '' }).exactOptional(),
                  picking: z.float32().meta({ description: '' }).exactOptional(),
                  postage: z.float32().meta({ description: '' }).exactOptional(),
                  print: z.float32().meta({ description: '' }).exactOptional(),
                  total: z.float32().meta({ description: '' }).exactOptional(),
                })
                .exactOptional(),
              itemCount: z
                .int()
                .meta({ description: 'Total number of items accounted for' })
                .exactOptional(),
              items: z
                .array(
                  z.object({
                    id: z.int().min(1).exactOptional(),
                    name: z.string().exactOptional(),
                    quantity: z.int().min(1).exactOptional(),
                    wmsItemId: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              merchant: z
                .object({
                  id: z.int().meta({ description: '' }).exactOptional(),
                  name: z.string().meta({ description: 'Name of the merchant' }).exactOptional(),
                })
                .exactOptional(),
              order: z
                .object({
                  id: z.int().meta({ description: 'FDC order id' }).exactOptional(),
                  invoiceDate: z.iso
                    .date()
                    .meta({ description: 'Date of the order when it was recorded by accounting.' })
                    .exactOptional(),
                  merchantOrderId: z
                    .int()
                    .meta({ description: 'Merchant order id' })
                    .exactOptional(),
                  recordedDate: z.iso
                    .date()
                    .meta({ description: 'Date of the order when it was initially received.' })
                    .exactOptional(),
                })
                .exactOptional(),
              warehouse: z
                .object({
                  id: z.int().meta({ description: '' }).exactOptional(),
                  shortName: z
                    .string()
                    .meta({ description: 'Name of the merchant' })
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.xor([
        z.intersection(
          z.object({
            password: z.string().meta({ description: '' }),
            username: z.string().meta({ description: '' }),
          }),
          z.object({
            client_id: z.string().meta({ description: 'Id and secret provided by FDC' }),
            client_secret: z.string(),
            grant_type: z
              .enum(['password', 'refresh_token'])
              .meta({ description: "Indicates how you're authenticating your request" }),
            scope: z
              .literal('oms')
              .default('oms')
              .meta({ description: 'Currently limited to Order Management System' }),
          }),
        ),
        z.intersection(
          z.object({
            refresh_token: z
              .string()
              .meta({
                description:
                  'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
              }),
          }),
          z.lazy(
            () => Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
          ),
        ),
      ]),
    )
    .output(
      z.object({
        access_token: z.string().exactOptional(),
        expires_in: z.int().exactOptional(),
        refresh_token: z.string().exactOptional(),
        token_type: z.string().default('Bearer').exactOptional(),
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
      z.object({
        fromDate: z.string(),
        toDate: z.string(),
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
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(80)
          .exactOptional(),
        hydrate: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(
      z
        .xor([
          Paths1ordersPostResponses201ContentApplication1jsonSchema,
          z
            .intersection(
              Paths1ordersPostResponses201ContentApplication1jsonSchema,
              z.object({
                integrator: z.string().meta({ description: '' }).exactOptional(),
                lineItems: z
                  .array(
                    z
                      .object({
                        id: z.int().exactOptional(),
                        inventoryDetails: z
                          .array(
                            z.object({
                              expirationDate: z.iso.date().exactOptional(),
                              lotNum: z.string().exactOptional(),
                              quantity: z.int().exactOptional(),
                              serialNum: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        lineDetails: z
                          .object({
                            description: z.string().exactOptional(),
                            externalSku: z.string().exactOptional(),
                            id: z.int().exactOptional(),
                            name: z.string().exactOptional(),
                            totalQuantity: z.int().exactOptional(),
                          })
                          .exactOptional(),
                        requestedSkuData: z
                          .object({
                            declaredValue: z
                              .string()
                              .regex(/^[0-9.]+$/)
                              .exactOptional(),
                            id: z.int().exactOptional(),
                            quantity: z.int().exactOptional(),
                            sku: z.string().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .meta({ description: '' }),
                  )
                  .exactOptional(),
                trackingNumbers: z
                  .array(
                    z.object({
                      carrier: z
                        .object({
                          canReprintPostage: z.boolean().exactOptional(),
                          enabled: z.boolean().exactOptional(),
                          id: z.int(),
                          includePeripherals: z.boolean().exactOptional(),
                          internalRatesOnly: z.boolean().exactOptional(),
                          name: z.string(),
                          requiresDimensions: z.boolean().exactOptional(),
                          symbol: z.string(),
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Requires hydrate to be set in the request and the corresponding node will be filled.',
            }),
        ])
        .meta({ description: 'Standard Order Response or a Hydrated Response' }),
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
      z.object({
        integrator: z
          .enum([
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
          ])
          .meta({
            description:
              'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
          })
          .exactOptional(),
        items: z.array(
          z.object({
            declaredValue: z
              .string()
              .regex(/^[0-9.]+$/)
              .meta({
                description:
                  'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
                examples: ['129.99'],
              }),
            quantity: z.int().min(1),
            sku: z.string(),
          }),
        ),
        merchantId: z
          .int()
          .meta({
            description:
              'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
          })
          .exactOptional(),
        merchantOrderId: z.string().meta({ description: 'Unique ID provided by the merchant' }),
        notes: z.string().exactOptional(),
        recipient: z.object({
          address1: z.string().meta({ description: 'Address Line 1' }),
          address2: z.string().meta({ description: 'Address Line 2' }).exactOptional(),
          addressLocality: z.string().meta({ description: 'City' }),
          addressRegion: z.string().meta({ description: 'Province / State' }),
          companyName: z.string().exactOptional(),
          country: z
            .string()
            .meta({
              description: 'Country, for best results please provide the two character ISO code',
            }),
          email: z.string().meta({ description: 'Email, required for international shipments' }),
          firstName: z.string(),
          lastName: z.string(),
          phone: z
            .string()
            .meta({ description: 'Phone number, required for international shipments' }),
          postalCode: z.string().meta({ description: 'Postal Code / Zip' }).exactOptional(),
        }),
        shippingMethod: z
          .string()
          .meta({
            description: 'Custom for you, it will be mapped to an actual method within the OMS UI',
            examples: ['Ground'],
          }),
        warehouse: z
          .object({ id: z.int().exactOptional() })
          .meta({
            description:
              'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        currentStatus: z.object({
          createdBy: z
            .lazy(
              () =>
                Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
            )
            .exactOptional(),
          date: z.iso
            .datetime({ offset: true })
            .meta({ description: 'DateTime of Status Event' })
            .exactOptional(),
          id: z.int(),
          reason: z.string().meta({ description: 'Explanation for status' }).exactOptional(),
          status: z
            .object({
              actionRequiredBy: z
                .object({
                  id: z.int().exactOptional(),
                  name: z
                    .string()
                    .meta({
                      description:
                        'Human readable description of responsible party to resolve the issue',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Responsibility for resolving this issue' })
                .exactOptional(),
              code: z
                .string()
                .regex(/^\d{6}$/)
                .meta({
                  description: 'Code, see [status codes](#section/Getting-Started/Status-Codes)',
                }),
              detail: z.string().exactOptional(),
              detailCode: z.string().regex(/^\d{2}$/),
              id: z.int().meta({ description: 'Depricated, use code instead' }).exactOptional(),
              isClosed: z
                .boolean()
                .meta({ description: 'Depricated, does this status event close the order' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'Depricated, use stage/state instead' })
                .exactOptional(),
              reason: z.string().meta({ description: 'Depricated' }).exactOptional(),
              stage: z.object({
                code: z.string().exactOptional(),
                name: z.string().exactOptional(),
              }),
              state: z.object({
                code: z.string().exactOptional(),
                name: z.string().exactOptional(),
              }),
            })
            .exactOptional(),
        }),
        departDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'DateTime order departed an FDC warehouse' })
          .exactOptional(),
        dispatchDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'DateTime order was dispatched for fulfillment by FDC' })
          .exactOptional(),
        id: z.int().meta({ description: 'FDC ID for this order' }),
        merchant: z.object({
          id: z.int(),
          name: z.string().meta({ description: 'Merchant Company Name' }),
        }),
        merchantOrderId: z.string().meta({ description: 'Merchant provided ID' }),
        merchantShippingMethod: z.string().meta({ description: 'Requested ship method' }),
        originalConsignee: z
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
        parentOrder: z
          .object({
            id: z
              .int()
              .meta({ description: 'Reference to parent `id` if order was grouped' })
              .exactOptional(),
          })
          .exactOptional(),
        purchaseOrderNum: z.string().meta({ description: 'Merchant provided PO#' }).exactOptional(),
        recordedOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'DateTime order was recorded by FDC' }),
        trackingNumbers: z
          .array(
            z.object({
              barcodeScanValue: z
                .string()
                .meta({
                  description: 'The computer readable alternative to the human readable',
                  deprecated: true,
                })
                .exactOptional(),
              carrier: z.object({ id: z.int() }).exactOptional(),
              value: z
                .string()
                .meta({
                  description: 'The human readable tracking number recipients (consignee) expect',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        validatedConsignee: z.lazy(
          () =>
            Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
        ),
        warehouse: z.object({ id: z.int() }).meta({ description: '' }).exactOptional(),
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
      z.object({
        id: z.string(),
        merchantId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        hydrate: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
            ),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        trackingNumber: z.string().meta({ description: 'Tracking number of package' }),
        weightOverride: z
          .float32()
          .meta({ description: 'Override predicted weight of package' })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        reason: z.string().meta({ description: 'Human-readable description' }),
        status: z.object({ code: z.string().regex(/^\d{6}$/) }),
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
      z.object({
        fromDate: z.string(),
        toDate: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .input(z.object({ trackingNumber: z.string().exactOptional() }))
    .output(
      z
        .object({
          destination: z
            .lazy(() => Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin)
            .exactOptional(),
          fdcOrderId: z.int().exactOptional(),
          firstCheckedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
          firstTransitEvent: z.iso.datetime({ offset: true }).exactOptional(),
          lastCheckedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
          lastUpdatedDateTime: z.iso.datetime({ offset: true }).exactOptional(),
          origin: z
            .object({
              bbox: z.array(z.any()).exactOptional(),
              centerline: z
                .lazy(
                  () =>
                    Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometry,
                )
                .exactOptional(),
              geometry: z
                .object({
                  coordinates: z.xor([
                    z.array(
                      z.lazy(
                        () =>
                          Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometryPropertiesCoordinatesOneOf1,
                      ),
                    ),
                    z.array(z.number()),
                  ]),
                  type: z
                    .enum([
                      'Point',
                      'LineString',
                      'Polygon',
                      'MultiPoint',
                      'MultiLineString',
                      'MultiPolygon',
                    ])
                    .meta({ description: 'the geometry type', examples: ['Point'] }),
                })
                .meta({
                  description: 'GeoJSon geometry',
                  externalDocs: { url: 'http://geojson.org/geojson-spec.html#geometry-objects' },
                }),
              id: z.int().exactOptional(),
              properties: z.object({ name: z.string().exactOptional() }),
              title: z.string().exactOptional(),
              type: z.literal('Feature').meta({ examples: ['Feature'] }),
            })
            .meta({
              description: 'GeoJSon Feature',
              externalDocs: { url: 'https://tools.ietf.org/html/rfc7946#section-3.2' },
            })
            .exactOptional(),
          status: z.string().exactOptional(),
          statusCategoryCode: z.int().exactOptional(),
          statusDateTime: z.iso.datetime({ offset: true }).exactOptional(),
          statusMessage: z.string().exactOptional(),
          trackedEvents: z
            .array(
              z.object({
                eventCategory: z.string().exactOptional(),
                eventCategoryCode: z.int().exactOptional(),
                eventDateTime: z.iso.datetime({ offset: true }).exactOptional(),
                eventLocation: z
                  .lazy(
                    () => Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
                  )
                  .exactOptional(),
                eventSource: z
                  .enum(['carrier', 'internal'])
                  .meta({ examples: ['carrier'] })
                  .exactOptional(),
                eventStatus: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          trackingNumber: z
            .object({
              barcodeScanValue: z
                .string()
                .meta({
                  description: 'The computer readable alternative to the human readable',
                  deprecated: true,
                })
                .exactOptional(),
              carrier: z.object({ id: z.int() }).exactOptional(),
              value: z
                .string()
                .meta({
                  description: 'The human readable tracking number recipients (consignee) expect',
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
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
      z
        .object({
          apiKey: z.string().meta({ description: 'Depricated', deprecated: true }).exactOptional(),
          contactInfo: z
            .object({
              apiKey: z
                .string()
                .meta({ description: 'Depricated', deprecated: true })
                .exactOptional(),
              contactInfo: z
                .lazy(
                  () =>
                    Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
                )
                .exactOptional(),
              createDate: z.iso.datetime({ offset: true }).exactOptional(),
              deptLeader: z.boolean().meta({ deprecated: true }).exactOptional(),
              id: z.int(),
              merchant: z.object({ id: z.int().exactOptional() }).exactOptional(),
              name: z.string().exactOptional(),
              status: z.boolean().exactOptional(),
              updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
              updatedBy: z.iso.datetime({ offset: true }).exactOptional(),
              username: z.string().exactOptional(),
            })
            .meta({ description: '' })
            .exactOptional(),
          createDate: z.iso.datetime({ offset: true }).exactOptional(),
          deptLeader: z.boolean().meta({ deprecated: true }).exactOptional(),
          id: z.int(),
          merchant: z.object({ id: z.int().exactOptional() }).exactOptional(),
          name: z.string().exactOptional(),
          status: z.boolean().exactOptional(),
          updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
          updatedBy: z.iso.datetime({ offset: true }).exactOptional(),
          username: z.string().exactOptional(),
        })
        .meta({ description: '' }),
    ),
}
