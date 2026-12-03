import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChangesAttachmentSchema,
  ClientProfileDataSchema,
  CommititemfeedorderstatusRequestSchema,
  EventSchema,
  FeedConfigurationRequestSchema,
  GetPaymenttransactionSchema,
  GetfeedorderstatusSchema,
  HookConfigurationRequestSchema,
  HookConfigurationSchema,
  Item1Schema,
  MarketplaceSchema,
  PaymentDataSchema,
  RatesAndBenefitsDataSchema,
  RegisterChangeSchema,
  SellerSchema,
  ShippingDataSchema,
  StorePreferencesDataSchema,
  TestJSONataExpressionSchema,
  UpdatepartialinvoiceSendTrackingNumberSchema,
  UserorderdetailsSchema,
  UserorderslistSchema,
} from '../components'

export const getApiCheckoutPvtConfigurationWindowToChangeSeller = os
  .route({
    method: 'GET',
    path: '/api/checkout/pvt/configuration/window-to-change-seller',
    tags: ['Change seller'],
    summary: 'Get window to change seller',
    description:
      'Retrieves a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rThe default period for this window is of 2 days, but it can be configured by the request Update window to change seller.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCheckoutPvtConfigurationWindowToChangeSeller = os
  .route({
    method: 'POST',
    path: '/api/checkout/pvt/configuration/window-to-change-seller',
    tags: ['Change seller'],
    summary: 'Update window to change seller',
    description:
      'Updates a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rIt is possible to check the current window using the request Get window to change seller.',
    successStatus: 201,
  })
  .input(
    type({
      waitingTime: type('number.integer').describe(
        'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOmsPvtAdminReportsCompleted = os
  .route({
    method: 'GET',
    path: '/api/oms/pvt/admin/reports/completed',
    tags: ['Export order report'],
    summary: "Export order report with status 'Completed'",
    description:
      'Retrieves a list of all order reports that are `completed`, by `accountName`. Be aware that the scope of the export log is per user. \r\n\r\n> This endpoint is for VTEX internal use, and it is not meant to be used by clients.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOmsPvtAdminReportsInprogress = os
  .route({
    method: 'GET',
    path: '/api/oms/pvt/admin/reports/inprogress',
    tags: ['Export order report'],
    summary: "Export order report with status 'In Progress'",
    description:
      'Retrieves a list of all order reports that are `in progress`, by `accountName`. Be aware that the scope of the export log is per user. \r\n\r\n> This endpoint is for VTEX internal use, and it is not meant to be used by clients.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOmsPvtFeedOrdersStatus = os
  .route({
    method: 'GET',
    path: '/api/oms/pvt/feed/orders/status',
    tags: ['Feed v2 (deprecated)'],
    summary: 'Get feed order status',
    description: 'Get feed order status (deprecated)',
  })
  .input(type({ maxLot: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOmsPvtOrders = os
  .route({
    method: 'GET',
    path: '/api/oms/pvt/orders',
    tags: ['Orders'],
    summary: 'List orders',
    description:
      "Retrieves a list of orders according to the filters described below. \r\n\r\nThe limit of information retrieval is 30 pages, the default number of orders per page is 15 and it is possible to configure it up to 100 using the  `per_page` parameter. \r\n\r\n Be aware that as of October 3rd, 2018, this endpoint will not return the `items` property. \n\r\n\r> This should **not** be used for integrations. Use the [orders Feed or hook](https://developers.vtex.com/docs/guides/orders-feed) for this purpose.\n\r\n\rThis endpoint returns only orders that already have been indexed, which takes approximately four minutes. Because of this, the data retrieved may present inconsistencies. To get live up-to-date information and [build order integrations](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration) use the [orders Feed or hook](https://developers.vtex.com/docs/guides/orders-feed).\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
  })
  .input(
    type({
      'orderBy?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      f_creationDate: type('string'),
      'f_hasInputInvoice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': type('string'),
      'utc?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'f_shippingEstimate?': type('string'),
      'f_invoicedDate?': type('string'),
      'f_authorizedDate?': type('string'),
      'f_UtmSource?': type('string'),
      'f_sellerNames?': type('string'),
      'f_callCenterOperatorName?': type('string'),
      'f_salesChannel?': type('string'),
      'salesChannelId?': type('string'),
      'f_affiliateId?': type('string'),
      'f_status?': type('string'),
      'incompleteOrders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'f_paymentNames?': type('string'),
      'f_RnB?': type('string'),
      'searchField?': type('string'),
      'f_isInstore?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOmsPvtOrdersOrderId = os
  .route({
    method: 'GET',
    path: '/api/oms/pvt/orders/{orderId}',
    tags: ['Orders'],
    summary: 'Get order',
    description:
      'This endpoint retrieves order details by searching a specific order ID or sequence number.\n\r\n\r> The `View order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).\r\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer\'s journey.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "orderId": "1244730712239-01",\r\n    "sequence": "502790",\r\n    "marketplaceOrderId": "",\r\n    "marketplaceServicesEndpoint": null,\r\n    "sellerOrderId": "SLR-1244730712239-01",\r\n    "origin": "Marketplace",\r\n    "affiliateId": "",\r\n    "salesChannel": "1",\r\n    "merchantName": null,\r\n    "status": "payment-approved",\r\n    "statusDescription": "Pagamento Aprovado",\r\n    "value": 2012,\r\n    "creationDate": "2022-07-06T09:11:51.4597231+00:00",\r\n    "lastChange": "2022-07-06T09:12:00.2849749+00:00",\r\n    "orderGroup": "1244730712239",\r\n    "totals": [\r\n        {\r\n            "id": "Items",\r\n            "name": "Total dos Itens",\r\n            "value": 2265\r\n        },\r\n        {\r\n            "id": "Discounts",\r\n            "name": "Total dos Descontos",\r\n            "value": -453\r\n        },\r\n        {\r\n            "id": "Shipping",\r\n            "name": "Total do Frete",\r\n            "value": 200\r\n        },\r\n        {\r\n            "id": "Tax",\r\n            "name": "Total da Taxa",\r\n            "value": 0\r\n        }\r\n    ],\r\n    "items": [\r\n        {\r\n            "uniqueId": "A14AD652AC5D40FBB0137D3ADA3CB800",\r\n            "id": "12",\r\n            "productId": "8",\r\n            "ean": null,\r\n            "lockId": null,\r\n            "itemAttachment": {\r\n                "content": {},\r\n                "name": null\r\n            },\r\n            "attachments": [],\r\n            "quantity": 1,\r\n            "seller": "ppxpssp",\r\n            "name": "Camiseta P Azul",\r\n            "refId": "COP01_P-A",\r\n            "price": 2265,\r\n            "listPrice": 2265,\r\n            "manualPrice": null,\r\n            "priceTags": [\r\n                {\r\n                    "name": "discount@price-d0231eb3-e9a4-47b2-9c74-bc346df11ce4#e9bb430d-30b3-4461-a86e-f66f35b2915d",\r\n                    "value": -453,\r\n                    "isPercentual": false,\r\n                    "identifier": "d0231eb3-e9a4-47b2-9c74-bc346df11ce4",\r\n                    "rawValue": -4.53,\r\n                    "rate": null,\r\n                    "jurisCode": null,\r\n                    "jurisType": null,\r\n                    "jurisName": null\r\n                }\r\n            ],\r\n            "imageUrl": "https://ppxps.vteximg.com.br/arquivos/ids/155407-55-55/EE803C74-37A5-4804-B1A6-9F12D22EA505.png?v=637559269453730000",\r\n            "detailUrl": "/camiseta/p",\r\n            "components": [],\r\n            "bundleItems": [],\r\n            "params": [],\r\n            "offerings": [],\r\n            "sellerSku": "12",\r\n            "priceValidUntil": "2023-07-06T09:11:04.0000000+00:00",\r\n            "commission": 0,\r\n            "tax": 0,\r\n            "preSaleDate": null,\r\n            "additionalInfo": {\r\n                "brandName": "Marca TOP",\r\n                "brandId": "2000001",\r\n                "categoriesIds": "/7/",\r\n                "categories": [\r\n                    {\r\n                        "id": 7,\r\n                        "name": "Roupas"\r\n                    }\r\n                ],\r\n                "productClusterId": "",\r\n                "commercialConditionId": "1",\r\n                "dimension": {\r\n                    "cubicweight": 1.0000,\r\n                    "height": 6.0000,\r\n                    "length": 10.0000,\r\n                    "weight": 4.0000,\r\n                    "width": 8.0000\r\n                },\r\n                "offeringInfo": null,\r\n                "offeringType": null,\r\n                "offeringTypeId": null\r\n            },\r\n            "measurementUnit": "un",\r\n            "unitMultiplier": 1.0000,\r\n            "sellingPrice": 1812,\r\n            "isGift": false,\r\n            "shippingPrice": null,\r\n            "rewardValue": 0,\r\n            "freightCommission": 0,\r\n            "priceDefinition": {\r\n                "sellingPrices": [\r\n                    {\r\n                        "value": 1812,\r\n                        "quantity": 1\r\n                    }\r\n                ],\r\n                "calculatedSellingPrice": 1812,\r\n                "total": 1812\r\n            },\r\n            "taxCode": "1122",\r\n            "parentItemIndex": null,\r\n            "parentAssemblyBinding": null,\r\n            "callCenterOperator": null,\r\n            "serialNumbers": null,\r\n            "assemblies": [],\r\n            "costPrice": null\r\n        }\r\n    ],\r\n    "marketplaceItems": [],\r\n    "clientProfileData": {\r\n        "id": "clientProfileData",\r\n        "email": "0bf94cbf23ff410aaaf7c707dd8a808c@ct.vtex.com.br",\r\n        "firstName": "Paulo",\r\n        "lastName": "Filho",\r\n        "documentType": "cpf",\r\n        "document": "11156703794",\r\n        "phone": "+5521971126360",\r\n        "corporateName": null,\r\n        "tradeName": null,\r\n        "corporateDocument": null,\r\n        "stateInscription": null,\r\n        "corporatePhone": null,\r\n        "isCorporate": false,\r\n        "userProfileId": "ca0695a8-df34-4076-8663-725041930c75",\r\n        "customerClass": null\r\n    },\r\n    "giftRegistryData": null,\r\n    "marketingData": {\r\n        "id": "marketingData",\r\n        "utmSource": null,\r\n        "utmPartner": null,\r\n        "utmMedium": null,\r\n        "utmCampaign": null,\r\n        "coupon": null,\r\n        "utmiCampaign": null,\r\n        "utmipage": null,\r\n        "utmiPart": null,\r\n        "marketingTags": [\r\n            "vtex-subscription"\r\n        ]\r\n    },\r\n    "ratesAndBenefitsData": {\r\n        "id": "ratesAndBenefitsData",\r\n        "rateAndBenefitsIdentifiers": [\r\n            {\r\n                "description": "Desconto de 20% no pedido para assinatura",\r\n                "featured": true,\r\n                "id": "d0231eb3-e9a4-47b2-9c74-bc346df11ce4",\r\n                "name": "Desconto 20% assinante",\r\n                "matchedParameters": {},\r\n                "additionalInfo": null\r\n            }\r\n        ]\r\n    },\r\n    "shippingData": {\r\n        "id": "shippingData",\r\n        "address": {\r\n            "addressType": "residential",\r\n            "receiverName": "Paulo Filho",\r\n            "addressId": "1651158093975",\r\n            "postalCode": "21341-270",\r\n            "city": "Rio de Janeiro",\r\n            "state": "RJ",\r\n            "country": "BRA",\r\n            "street": "Rua Pinto Teles",\r\n            "number": "1",\r\n            "neighborhood": "Praça Seca",\r\n            "complement": null,\r\n            "reference": null,\r\n            "geoCoordinates": [\r\n                -43.350608825683594,\r\n                -22.886520385742188\r\n            ]\r\n        },\r\n        "logisticsInfo": [\r\n            {\r\n                "itemIndex": 0,\r\n                "selectedSla": "Normal",\r\n                "lockTTL": "12d",\r\n                "price": 200,\r\n                "listPrice": 200,\r\n                "sellingPrice": 200,\r\n                "deliveryWindow": null,\r\n                "deliveryCompany": "Transportadora",\r\n                "shippingEstimate": "2bd",\r\n                "shippingEstimateDate": "2022-07-08T09:11:57.8421126+00:00",\r\n                "slas": [\r\n                    {\r\n                        "id": "Normal",\r\n                        "name": "Normal",\r\n                        "shippingEstimate": "2bd",\r\n                        "deliveryWindow": null,\r\n                        "price": 200,\r\n                        "deliveryChannel": "delivery",\r\n                        "pickupStoreInfo": {\r\n                            "additionalInfo": null,\r\n                            "address": null,\r\n                            "dockId": null,\r\n                            "friendlyName": null,\r\n                            "isPickupStore": false\r\n                        },\r\n                        "polygonName": "",\r\n                        "lockTTL": "12d",\r\n                        "pickupPointId": null,\r\n                        "transitTime": "2bd"\r\n                    }\r\n                ],\r\n                "shipsTo": [\r\n                    "BRA"\r\n                ],\r\n                "deliveryIds": [\r\n                    {\r\n                        "courierId": "1",\r\n                        "courierName": "Transportadora",\r\n                        "dockId": "169fe66",\r\n                        "quantity": 1,\r\n                        "warehouseId": "166cb0c",\r\n                        "accountCarrierName": null\r\n                    }\r\n                ],\r\n                "deliveryChannel": "delivery",\r\n                "pickupStoreInfo": {\r\n                    "additionalInfo": null,\r\n                    "address": null,\r\n                    "dockId": null,\r\n                    "friendlyName": null,\r\n                    "isPickupStore": false\r\n                },\r\n                "addressId": "1651158093975",\r\n                "polygonName": "",\r\n                "pickupPointId": null,\r\n                "transitTime": "2bd"\r\n            }\r\n        ],\r\n        "trackingHints": null,\r\n        "selectedAddresses": [\r\n            {\r\n                "addressId": "1651158093975",\r\n                "addressType": "residential",\r\n                "receiverName": "Paulo Filho",\r\n                "street": "Rua Pinto Teles",\r\n                "number": "1",\r\n                "complement": null,\r\n                "neighborhood": "Praça Seca",\r\n                "postalCode": "21341-270",\r\n                "city": "Rio de Janeiro",\r\n                "state": "RJ",\r\n                "country": "BRA",\r\n                "reference": null,\r\n                "geoCoordinates": [\r\n                    -43.350608825683594,\r\n                    -22.886520385742188\r\n                ]\r\n            }\r\n        ]\r\n    },\r\n    "paymentData": {\r\n        "giftCards": [],\r\n        "transactions": [\r\n            {\r\n                "isActive": true,\r\n                "transactionId": "A5BF0F884F314F788F4778B464EE1648",\r\n                "merchantName": "PPXPS",\r\n                "payments": [\r\n                    {\r\n                        "id": "06D8D76D4BD549EF9CC209D969ACBA84",\r\n                        "paymentSystem": "47",\r\n                        "paymentSystemName": "Cash",\r\n                        "value": 2012,\r\n                        "installments": 1,\r\n                        "referenceValue": 2012,\r\n                        "cardHolder": null,\r\n                        "cardNumber": null,\r\n                        "firstDigits": null,\r\n                        "lastDigits": null,\r\n                        "cvv2": null,\r\n                        "expireMonth": null,\r\n                        "expireYear": null,\r\n                        "url": null,\r\n                        "giftCardId": null,\r\n                        "giftCardName": null,\r\n                        "giftCardCaption": null,\r\n                        "redemptionCode": null,\r\n                        "group": "cash",\r\n                        "tid": null,\r\n                        "dueDate": null,\r\n                        "connectorResponses": {},\r\n                        "giftCardProvider": null,\r\n                        "giftCardAsDiscount": null,\r\n                        "koinUrl": null,\r\n                        "accountId": null,\r\n                        "parentAccountId": null,\r\n                        "bankIssuedInvoiceIdentificationNumber": null,\r\n                        "bankIssuedInvoiceIdentificationNumberFormatted": null,\r\n                        "bankIssuedInvoiceBarCodeNumber": null,\r\n                        "bankIssuedInvoiceBarCodeType": null,\r\n                        "billingAddress": null\r\n                    }\r\n                ]\r\n            }\r\n        ]\r\n    },\r\n    "packageAttachment": {\r\n        "packages": []\r\n    },\r\n    "sellers": [\r\n        {\r\n            "id": "ppxpssp",\r\n            "name": "ppxpssp",\r\n            "logo": "",\r\n            "fulfillmentEndpoint": "http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=ppxpssp&affiliateId=SLR&sc=1"\r\n        }\r\n    ],\r\n    "callCenterOperatorData": null,\r\n    "followUpEmail": "0a902f64ba1443c3b26ab5cb0b2aad9e@ct.vtex.com.br",\r\n    "lastMessage": null,\r\n    "hostname": "ppxps",\r\n    "invoiceData": null,\r\n    "changesAttachment": null,\r\n    "openTextField": {\r\n        "value": "Order Created By VTEX Subscription System"\r\n    },\r\n    "roundingError": 0,\r\n    "orderFormId": "3d59650b4e9a447d80ecfac4830926d9",\r\n    "commercialConditionData": null,\r\n    "isCompleted": true,\r\n    "customData": null,\r\n    "storePreferencesData": {\r\n        "countryCode": "BRA",\r\n        "currencyCode": "BRL",\r\n        "currencyFormatInfo": {\r\n            "CurrencyDecimalDigits": 2,\r\n            "CurrencyDecimalSeparator": ",",\r\n            "CurrencyGroupSeparator": ".",\r\n            "CurrencyGroupSize": 3,\r\n            "StartsWithCurrencySymbol": true\r\n        },\r\n        "currencyLocale": 1046,\r\n        "currencySymbol": "R$",\r\n        "timeZone": "E. South America Standard Time"\r\n    },\r\n    "allowCancellation": true,\r\n    "allowEdition": false,\r\n    "isCheckedIn": false,\r\n    "marketplace": null,\r\n    "authorizedDate": "2022-07-06T09:11:56.0006230+00:00",\r\n    "invoicedDate": null,\r\n    "cancelReason": null,\r\n    "itemMetadata": {\r\n        "Items": [\r\n            {\r\n                "Id": "12",\r\n                "Seller": "1",\r\n                "Name": "Camiseta P Azul",\r\n                "SkuName": "P Azul",\r\n                "ProductId": "8",\r\n                "RefId": "COP01_P-A",\r\n                "Ean": null,\r\n                "ImageUrl": "http://ppxps.vteximg.com.br/arquivos/ids/155407-55-55/EE803C74-37A5-4804-B1A6-9F12D22EA505.png?v=637559269453730000",\r\n                "DetailUrl": "/camiseta/p",\r\n                "AssemblyOptions": []\r\n            }\r\n        ]\r\n    },\r\n    "subscriptionData": {\r\n        "SubscriptionGroupId": "C191822AF072C7508F9BBBC655FE8E60",\r\n        "Subscriptions": [\r\n            {\r\n                "ExecutionCount": 274,\r\n                "PriceAtSubscriptionDate": 2265.0,\r\n                "ItemIndex": 0,\r\n                "Plan": {\r\n                    "type": "RECURRING_PAYMENT",\r\n                    "frequency": {\r\n                        "periodicity": "DAILY",\r\n                        "interval": 1\r\n                    },\r\n                    "validity": {\r\n                        "begin": "2021-10-05T00:00:00.0000000+00:00",\r\n                        "end": null\r\n                    }\r\n                }\r\n            }\r\n        ]\r\n    },\r\n    "taxData": null,\r\n    "checkedInPickupPointId": null,\r\n    "cancellationData": null\r\n}\r\n```',
  })
  .input(type({ orderId: type('string') }))
  .output(
    type({
      'affiliateId?': type('string').describe(
        'Three letter code identifying the marketplace where the order was placed.',
      ),
      'allowCancellation?': type('boolean').describe(
        'Indicates whether cancelation is allowed for the order.',
      ),
      'allowEdition?': type('boolean').describe(
        'Indicates whether edition is allowed for the order.',
      ),
      'approvedBy?': type('string | null').describe(
        'User that approved the order, in case of manual approval.',
      ),
      'authorizedDate?': type('string').describe('Date in which the order was authorized in UTC.'),
      'callCenterOperatorData?': 'string | null',
      'cancelReason?': type('string | null').describe('Reason for cancelation.'),
      'cancelledBy?': type('string | null').describe('User that canceled the order.'),
      'changesAttachment?': ChangesAttachmentSchema,
      'clientProfileData?': ClientProfileDataSchema,
      'commercialConditionData?': 'string | null',
      'creationDate?': type('string | null').describe('Creation date.'),
      'customData?': 'string | null',
      'emailTracked?': type('string').describe('Email tracked.'),
      'followUpEmail?': 'string',
      'giftRegistryData?': 'string | null',
      'hostname?': 'string',
      'invoiceData?': type(type({}))
        .or('null')
        .describe("Information pertinent to the order's invoice."),
      'invoicedDate?': type('string | null').describe(
        'Date in which the order was invoiced in UTC.',
      ),
      'isCheckedIn?': type('boolean').describe('Indicates whether client is checked in.'),
      'isCompleted?': 'boolean',
      'items?': type(
        type({
          'additionalInfo?': type({
            'brandId?': type('string').describe('Brand ID.'),
            'brandName?': type('string').describe('Brand name.'),
            'dimension?': type({
              'cubicweight?': type('number').describe("The item's cubic weight."),
              'height?': type('number').describe("The item's height."),
              'length?': type('number').describe("The item's length."),
              'weight?': type('number').describe("The item's weight."),
              'width?': type('number').describe("The item's width."),
            }).describe('Dimension of the item.'),
            'offeringInfo?': type('string | null').describe('Offering information.'),
            'offeringType?': type('string | null').describe('Offering type.'),
            'offeringTypeId?': type('string | null').describe('Offering type ID.'),
          }).describe('Additional information.'),
          'attachments?': type('string[]').describe('Array containing information on attachments.'),
          'availability?': type('string').describe('Availability'),
          'bundleItems?': type(
            type({
              'id?': type('number.integer').describe('Service identifier.'),
              'name?': type('string').describe('Name.'),
              'price?': type('number.integer').describe('Price in cents.'),
              'type?': type('string').describe('Type'),
            }),
          )
            .array()
            .describe('Information on services sold along with the SKU. Example: a gift package.'),
          'detailUrl?': type('string').describe('Detail URL.'),
          'ean?': type('string | null').describe('European Article Number.'),
          'id?': type('string').describe('ID.'),
          'imageUrl?': type('string').describe('Image URL.'),
          'isGift?': type('boolean | null').describe('Indicates whether item is a gift.'),
          'listPrice?': type('number.integer | null').describe('List price in cents.'),
          'manualPrice?': type('number.integer | null').describe('Manual price in cents.'),
          'manualPriceAppliedBy?': type('string').describe(
            'User that applied the manual price, if that is the case.',
          ),
          'manufacturerCode?': type('string').describe('Manufacturer code.'),
          'measurementUnit?': type('string').describe('Measurement unit'),
          'modalType?': type('string').describe('Modal type.'),
          'name?': type('string').describe('Name.'),
          'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
          'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
          'preSaleDate?': type('string | null').describe('Presale date.'),
          'price?': type('number.integer | null').describe('Price in cents.'),
          'priceDefinition?': type({
            'calculatedSellingPrice?': type('number.integer').describe(
              'Calculated selling price in cents.',
            ),
            'sellingPrices?': type(
              type({
                'quantity?': type('number.integer').describe('Quantity.'),
                'value?': type('number.integer').describe('Value in cents.'),
              }),
            )
              .array()
              .describe('Selling prices.'),
            'total?': type('number.integer').describe('Total in cents.'),
          }).describe('Price information.'),
          'priceTags?': type(
            type({
              'identifier?': type('string').describe('Price tag identifier.'),
              'isPercentual?': type('boolean').describe(
                'Indicates whether price tag value is applied through a percentage.',
              ),
              'name?': type('string').describe('Name.'),
              'rawValue?': type('number.integer').describe('Raw value.'),
              'value?': type('number.integer').describe('Value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          'priceValidUntil?': type('string | null').describe('Price expiration date and time.'),
          'productCategories?': type({
            '{ID}?': type('string').describe(
              'Product category corresponding to the ID in the field key.',
            ),
          }).describe('Object, where each field is an ID from `productCategoryIds.'),
          'productCategoryIds?': type('string').describe('Product category IDs.'),
          'productId?': type('string').describe('Product ID.'),
          'productRefId?': type('string').describe('Product Ref ID.'),
          'quantity?': type('number.integer').describe('Quantity.'),
          'refId?': type('string').describe('Ref ID.'),
          'rewardValue?': type('number.integer | null').describe('Reward value in cents.'),
          'seller?': type('string').describe('Seller.'),
          'sellerChain?': type(type('string').describe('Seller.'))
            .array()
            .describe(
              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
            ),
          'sellingPrice?': type('number.integer | null').describe(
            'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
          ),
          'skuName?': type('string').describe('SKU name.'),
          'tax?': type('number.integer | null').describe('Tax value in cents.'),
          'uniqueId?': type('string').describe("Order's item unique ID."),
          'unitMultiplier?': type('number.integer').describe('Unit multiplier'),
        }),
      )
        .array()
        .describe('Information on each item in the order.'),
      'lastChange?': type('string | null').describe('Date of last change.'),
      'lastMessage?': 'string | null',
      'marketingData?': 'string | null',
      'marketplace?': MarketplaceSchema,
      'marketplaceItems?': type('string[]').describe('Marketplace items.'),
      'marketplaceOrderId?': type('string | null').describe('ID of the order in the marketplace.'),
      'marketplaceServicesEndpoint?': type('string | null').describe(
        'Marketplace endpoint for post purchase communication.',
      ),
      'merchantName?': type('string | null').describe('Merchant name.'),
      'openTextField?': 'string | null',
      'orderFormId?': 'string',
      'orderGroup?': type('string | null').describe('Order group.'),
      'orderId?': type('string').describe('Order ID.'),
      'origin?': type('string | null').describe('Origin.'),
      'packageAttachment?': type({
        'packages?': type(
          type({
            'cfop?': type('string').describe('Fiscal operation code.'),
            'courier?': type('string').describe(
              'The name of the carrier responsible for delivering the order.',
            ),
            'courierStatus?': type('string').describe('Courier status.'),
            'embeddedInvoice?': type('string').describe('Embedded voice in XML.'),
            'invoiceKey?': type('string').describe('Invoice key.'),
            'invoiceNumber?': type('string').describe('Number that identifies the invoice.'),
            'invoiceUrl?': type('string | null').describe('Invoice URL.'),
            'invoiceValue?': type('number.integer').describe('Invoice value in cents.'),
            'issuanceDate?': type('string').describe('Issuance date.'),
            'items?': type(
              type({
                'description?': type('string').describe('Description.'),
                'itemIndex?': type('number.integer').describe(
                  'Item index in reference to the position of the item in the `items` array.',
                ),
                'price?': type('number.integer').describe('Price in cents.'),
                'quantity?': type('number.integer').describe('Quantity.'),
                'unitMultiplier?': type('number').describe('Unit multiplier.'),
              }),
            )
              .array()
              .describe('Information on each item in the package.'),
            'restitutions?': type({
              'refund?': type({
                'items?': type(
                  type({
                    'itemIndex?': type('string').describe(
                      'Item index corresponding to the position of the item in the main `items` array.',
                    ),
                    'quantity?': type('number.integer').describe('Quantity.'),
                  }),
                )
                  .array()
                  .describe('Information on items.'),
              }).describe('Information on refunds.'),
            }).describe(
              'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
            ),
            'trackingNumber?': type('string').describe(
              'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
            ),
            'trackingUrl?': type('string').describe('Tracking URL.'),
            'type?': type('string').describe(
              'Invoice type `Output` for sales and `Input` for returns.',
            ),
            'volumes?': type('number.integer').describe(
              'Quantity of packages involved in the order.',
            ),
          }),
        )
          .array()
          .describe('Information on each package.'),
      }).describe('Package attachment.'),
      'paymentData?': PaymentDataSchema,
      'ratesAndBenefitsData?': RatesAndBenefitsDataSchema,
      'roundingError?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'salesChannel?': type('string | null').describe('Sales channel.'),
      'sellerOrderId?': type('string | null').describe('Seller order ID.'),
      'sellers?': type(SellerSchema).array().describe(''),
      'sequence?': type('string | null').describe('Sequence number.'),
      'shippingData?': ShippingDataSchema,
      'status?': type('string').describe('Status in the order workflow.'),
      'statusDescription?': type('string').describe(
        '`Deprecated`. Status description which is displayed on the Admin panel.',
      ),
      'storePreferencesData?': StorePreferencesDataSchema,
      'totals?': type(
        type({
          'id?': type('string').describe("Order's total ID."),
          'name?': type('string').describe("Order's total name."),
          'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "Order's total value.",
          ),
        }),
      )
        .array()
        .describe("Information on each of the order's totals."),
      'value?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
      ).describe('Value in cents.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOmsPvtOrdersOrderIdCancel = os
  .route({
    method: 'POST',
    path: '/api/oms/pvt/orders/{orderId}/cancel',
    tags: ['Orders'],
    summary: 'Cancel order',
    description:
      'You should use this endpoint to cancel an order by its order identification number (the `orderId`).\n\nA common scenario is one where the seller has a problem with the order fulfillment and needs to request the order cancellation to the marketplace. To do this, the seller would need to make this request, passing the `orderId` in the URL.\n\nYou should expect a response with the date when the notification was received, the orderId, and a receipt protocol code.\n\nBe aware that if the order status is already `Invoiced`, the order can only be canceled if—before using this request—you send a return invoice through the [Order Invoice Notification endpoint](https://developers.vtex.com/reference/invoice#invoicenotification).\n\r\n\r> The `Cancel order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).',
  })
  .input(
    type({
      orderId: type('string'),
      'reason?': type('string').describe('Reason for cancelling the order.'),
    }),
  )
  .output(
    type({
      'date?': type('string').describe('Date and time when the notification was received.'),
      'orderId?': type('string').describe('Identification of the order in the seller.'),
      'receipt?': type('string').describe(
        'Protocol code generated by the update. It may be `null`.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOmsPvtOrdersOrderIdChanges = os
  .route({
    method: 'POST',
    path: '/api/oms/pvt/orders/{orderId}/changes',
    tags: ['Orders'],
    summary: 'Register change on order',
    description:
      "\r\n> Timeout settings\r\n>\r\n> This is a synchronous API, which means the application requests data and waits until a value is returned. This behavior can cause timeout errors; to avoid them, we recommend setting the timeout in 20 seconds.\r\n\r\n This request allows [changing an order](https://help.vtex.com/en/tutorial/changing-items-from-a-completed-order--tutorials_190) by:\n\r- Adding items to an order\n\r- Removing items from an order\n\r- Applying discounts to the total value of the order\n\r- Incrementing the total value of the order. \n\nIn those scenarios of order changes, it is possible to insert a [Partial invoice](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe). The total value of the order will be updated after the insertion of the invoice, even when there is a partial invoice scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic. \n\r\n\rThis action can only be done for orders in these status:\n\r- `handling`\n\r- `waiting-for-fulfillment` \n\r\n\r> The `Change order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).",
  })
  .input(
    type({
      orderId: type('string'),
      discountValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'This field can be used to apply a discount to the total value of the order. Value in cents.',
      ),
      incrementValue: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'This field can be used to increment the total value of the order. Value in cents.',
      ),
      'itemsAdded?': type(
        type({
          id: type('string').describe('Product ID of the item.'),
          price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Price of the item in cents.',
          ),
          quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Amount of items to be added.',
          ),
        }),
      )
        .array()
        .describe('List of items that should be added to the order.'),
      'itemsRemoved?': type(
        type({
          id: type('string').describe('Product ID of the item.'),
          price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Price of the item in cents.',
          ),
          quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'Amount of items to be removed.',
          ),
        }),
      )
        .array()
        .describe('List of items that should be removed from the order.'),
      reason: type('string').describe(
        'Reason for order change. This may be shown to the shopper in the UI or transactional emails.',
      ),
      requestId: type('string').describe(
        'Request identification of the change. Only the first change made with each `requestId` will be effective on a given order. Use different IDs for different changes to the same order.',
      ),
    }),
  )
  .output(RegisterChangeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOmsPvtOrdersOrderIdConversationMessage = os
  .route({
    method: 'GET',
    path: '/api/oms/pvt/orders/{orderId}/conversation-message',
    tags: ['Conversation'],
    summary: 'Retrieve order conversation',
    description: 'List all order conversations of an order by its order ID.',
  })
  .input(type({ orderId: type('string'), 'reason?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOmsPvtOrdersOrderIdInteractions = os
  .route({
    method: 'POST',
    path: '/api/oms/pvt/orders/{orderId}/interactions',
    tags: ['Orders'],
    summary: 'Add log in orders',
    description: 'Add a Log in Interactions Order Array.',
  })
  .input(type({ orderId: type('string'), message: type('string'), source: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOmsPvtOrdersOrderIdInvoice = os
  .route({
    method: 'POST',
    path: '/api/oms/pvt/orders/{orderId}/invoice',
    tags: ['Invoice'],
    summary: 'Order invoice notification',
    description:
      "Entering the [invoice in the order](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/2WgQrlHTyVo4hLjhUs1LMT) is a required step for its [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196#order-status-details) to change to Invoiced - a sign that the order has been successfully completed. Remember that once an order is read as invoiced by the system, this status cannot be changed. \n\nThe total value of the order will be updated after the insertion of the invoice, even when there's a [Partial invoice](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic. \n\nWe strongly recommend that you always send the object of the invoiced items. With this practice, rounding errors will be avoided. \n\nWhen returning items, an input invoice must be sent through this call. For that, the `type` field should be filled in with `input`. \n\nIt is not allowed to use the same `invoiceNumber` in more than one request to the Order Invoice Notification endpoint.\n\nFor marketplace integrations: once the order is invoiced, the seller should use this request to send the invoice information to the marketplace. Be aware that this endpoint is also used by the seller to send the order tracking information. This, however, should be done in a separate moment, once the seller has the tracking information.  \n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).\n\r\n\r> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
  })
  .input(
    type({
      orderId: type('string'),
      'courier?': type('string | null').describe(
        'The name of the carrier responsible for delivering the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
      ),
      'dispatchedDate?': type('string | null').describe('Order dispatch date. May be `null`.'),
      'embeddedInvoice?': type('string | null').describe(
        'XML text of the invoice, not the URL. This field is very important for external marketplace integrations such as Mercado Libre.',
      ),
      'invoiceKey?': type('string | null').describe(''),
      invoiceNumber: type('string | null').describe('Number that identifies the invoice.'),
      'invoiceUrl?': type('string | null').describe(
        'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
      ),
      invoiceValue: type('string').describe(
        'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
      ),
      issuanceDate: type('string').describe(
        'Issuance date of the invoice. You must add date and time in this field.',
      ),
      items: type(Item1Schema)
        .array()
        .describe('Array containing the SKUs that are being invoiced.'),
      'trackingNumber?': type('string | null').describe(
        'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
      ),
      'trackingUrl?': type('string | null').describe(
        'The URL used to track the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
      ),
      type: type('string').describe(
        'The type of invoice. There are two possible values: **Output** and **Input**. The Output type should be used when the invoice you are sending is a selling invoice. The Input type should be used when you send a return invoice.',
      ),
    }),
  )
  .output(
    type({
      'date?': type('string').describe('Date and time when the notification was received.'),
      'orderId?': type('string').describe('Identification of the order in the seller.'),
      'receipt?': type('string').describe(
        'Protocol code generated by the update. It may be `null`.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumber = os
  .route({
    method: 'PATCH',
    path: '/api/oms/pvt/orders/{orderId}/invoice/{invoiceNumber}',
    tags: ['Invoice'],
    summary: "Update order's partial invoice (send tracking number)",
    description:
      'Update a given order, adding its tracking number to its [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe).\n\r\n\rAfter using this call to add a tracking number to an order, you can use the [Update order tracking status](https://developers.vtex.com/vtex-rest-api/reference/tracking#updatetrackingstatus) API request to add tracking events.\n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).',
  })
  .input(
    type({
      orderId: type('string'),
      invoiceNumber: type('string'),
      courier: type('string | null').describe(
        'The name of the carrier responsible for delivering the order.',
      ),
      dispatchedDate: type('string | null').describe(
        'Date when the package was dispatched. For example, 2023-01-08T13:16:13.4617653+00:00.',
      ),
      trackingNumber: type('string').describe(
        'The number code that identifies the order tracking.',
      ),
      trackingUrl: type('string | null').describe('Package tracking URL.'),
    }),
  )
  .output(UpdatepartialinvoiceSendTrackingNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTracking = os
  .route({
    method: 'PUT',
    path: '/api/oms/pvt/orders/{orderId}/invoice/{invoiceNumber}/tracking',
    tags: ['Tracking'],
    summary: 'Update order tracking status',
    description:
      "This endpoint sends a tracking event to an order that already has a tracking number registered to its invoice.\n\r\n\rThis request is not meant to send tracking number and URL to the invoice. If you wish to send tracking number and URL to an order, use the [Update order's partial invoice API request](https://developers.vtex.com/docs/api-reference/orders-api#patch-/api/oms/pvt/orders/-orderId-/invoice/-invoiceNumber-). You can also learn more about [Partial invoice](https://help.vtex.com/en/tracks/partial-invoices--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenarios. \n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).",
  })
  .input(
    type({
      orderId: type('string'),
      invoiceNumber: type('string'),
      deliveredDate: type('string | null').describe(
        'Date and time of when the package was delivered. Note that it is different from the tracking date parameter. The `deliveredDate` format is `yyyy-mm-dd hh:mm`.',
      ),
      events: type(EventSchema).array().describe(''),
      isDelivered: type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOmsPvtOrdersOrderIdPaymentTransaction = os
  .route({
    method: 'GET',
    path: '/api/oms/pvt/orders/{orderId}/payment-transaction',
    tags: ['Payment'],
    summary: 'Retrieve payment transaction',
    description:
      "Retrieves transaction details by order ID. All events in the transaction will be registered in this call's response body. \n\nIn scenarios of [order changes](https://developers.vtex.com/vtex-rest-api/reference/registerchange), it is possible to insert a [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe). The total value of the order will be updated after the insertion of the invoice, even when there is a [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic.",
  })
  .input(type({ orderId: type('string') }))
  .output(GetPaymenttransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotification = os
  .route({
    method: 'POST',
    path: '/api/oms/pvt/orders/{orderId}/payments/{paymentId}/payment-notification',
    tags: ['Payment'],
    summary: 'Send payment notification',
    description:
      'Send a payment notification of a given order, by order ID.\n\r\n\r> The `Notify payment` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).',
  })
  .input(type({ orderId: type('string'), paymentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOmsPvtOrdersOrderIdStartHandling = os
  .route({
    method: 'POST',
    path: '/api/oms/pvt/orders/{orderId}/start-handling',
    tags: ['Orders'],
    summary: 'Start handling order',
    description:
      "Changes the status of an order to indicate that it is in `handling`.\n\r\n\r> Expect a `status 204` response with no content in case of a successful request. The store must validate this response to retry the call if the response differs from the `204` code, making this flow the store's responsibility. This endpoint can also respond with `status 500`. \n\r\n\r> The `Change order workflow status` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).",
    successStatus: 204,
    successDescription: '[No content](https://httpstatuses.com/204)',
  })
  .input(type({ orderId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOmsUserOrders = os
  .route({
    method: 'GET',
    path: '/api/oms/user/orders',
    tags: ['User orders'],
    summary: "Retrieve user's orders",
    description:
      'Lists all orders from a given client, filtering by their email. \r\n\r\n> Note that these requests are meant to be made by **Call center operator** profiles. Otherwise, they will return only orders from the same email making the request.',
  })
  .input(type({ clientEmail: type('string'), page: type('string'), per_page: type('string') }))
  .output(UserorderslistSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOmsUserOrdersOrderId = os
  .route({
    method: 'GET',
    path: '/api/oms/user/orders/{orderId}',
    tags: ['User orders'],
    summary: 'Retrieve user order details',
    description:
      "Lists all details from a user's order, through client's perspective. \r\n\r\n> Note that these requests are meant to be made by **Call center operator** profiles. Otherwise, they will return only orders from the same email making the request.",
  })
  .input(type({ orderId: type('string'), clientEmail: type('string') }))
  .output(UserorderdetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOrdersExpressionsJsonata = os
  .route({
    method: 'POST',
    path: '/api/orders/expressions/jsonata',
    tags: ['Feed v3'],
    summary: 'Test JSONata expression',
    description:
      "This endpoint allows you to test a JSON document with a JSONata expression, returning `true` if the document meets the criteria posed in the expression, or `false` if it does not.\n\r\n\rSince JSONata expressions can be used to filter order updates in the [Orders API feed and hook](https://developers.vtex.com/docs/guides/orders-feed), this endpoint can be used to test an expression's results before configuring the [feed or hook](https://developers.vtex.com/docs/guides/orders-feed).\n\r\n\rLearn more about how to use JSONata expressions, in the [JSONata documentation](https://docs.jsonata.org/overview.html).",
  })
  .input(TestJSONataExpressionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrdersFeed = os
  .route({
    method: 'GET',
    path: '/api/orders/feed',
    tags: ['Feed v3'],
    summary: 'Retrieve feed items',
    description:
      'Retrieve items from [feed](https://developers.vtex.com/docs/guides/orders-feed) queue. \n\r\nThe event will be removed if the message `send retry` is equal to, or greater than the maximum retention period.\r\n\r\n> This API will return `404 Not Found` if there is no [Feed Configuration](https://developers.vtex.com/docs/guides/orders-feed) available for the given X-VTEX-API-AppKey.',
  })
  .input(type({ maxlot: type('string') }))
  .output(type(GetfeedorderstatusSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOrdersFeed = os
  .route({
    method: 'POST',
    path: '/api/orders/feed',
    tags: ['Feed v3'],
    summary: 'Commit feed items',
    description:
      'Commit items in the [feed](https://developers.vtex.com/docs/guides/orders-feed) queue.',
  })
  .input(CommititemfeedorderstatusRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrdersFeedConfig = os
  .route({
    method: 'GET',
    path: '/api/orders/feed/config',
    tags: ['Feed v3'],
    summary: 'Get feed configuration',
    description:
      "The Orders Feed v3 is the best way to create order integrations. Below you can find details on the configuration API specification, and to know more see our [Feed v3 guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed) and our [order integration guide](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration).\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
  })
  .output(
    type({
      'approximateAgeOfOldestMessageInSeconds?': type('number').describe(
        'Aproximate age of the oldest message in the feed, measured in seconds.',
      ),
      'filter?': type({
        'disableSingleFire?': type('boolean').describe(
          'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
        ),
        'expression?': type('string').describe(
          'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is `FromOrders`.',
        ),
        'status?': type(type('string').describe('Order status to be filtered in the feed.'))
          .array()
          .describe(
            'List of order statuses that should be included in the feed. This should only be used in case `type` is `FromWorkflow`.',
          ),
        'type?': type('string').describe(
          'Determines what orders appear in the feed and how they are filtered. If a feed has the `FromWorkflow` type configuration, it will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field. A feed with the `FromOrders` type configuration gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions set in the `expression` field.',
        ),
      }).describe('Information on how orders are filtered to show on the feed.'),
      'quantity?': type('number.integer').describe(
        'Current number of messages in the feed, including messages that may not be visible due to time out after retrieval.',
      ),
      'queue?': type({
        'MessageRetentionPeriodInSeconds?': type('number.integer').describe(
          'Maximum life span of an order update after it gets to the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
        ),
        'visibilityTimeoutInSeconds?': type('number.integer').describe(
          'Period of time for which an item is not visible in the feed after it has been retrieved with the Get feed items request. Measured in seconds.',
        ),
      }).describe('Information that define the functioning of the queue.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOrdersFeedConfig = os
  .route({
    method: 'POST',
    path: '/api/orders/feed/config',
    tags: ['Feed v3'],
    summary: 'Create or update feed configuration',
    description:
      'The Orders Feed v3 is the best way to create order integrations. Below you can find details on the configuration API specification, and to know more see our [Feed v3 guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed) and our [order integration guide](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration)\n\r\n\rThere are two types of filtering that can be used. The `FromWorkflow` type filters orders by status, whereas the `FromOrders` type uses JSONata expressions to filter orders according to any property in the orders JSON document. This enables stores to filter delivered orders and orders in which products have been added or removed, for example. To learn more, access the [JSONata documentation](https://docs.jsonata.org/overview.html) and test filtering JSONata expressions with our [Test JSONata expression](https://developers.vtex.com/docs/api-reference/orders-api#post-/api/orders/expressions/jsonata) endpoint.',
    successDescription: 'Success',
  })
  .input(FeedConfigurationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiOrdersFeedConfig = os
  .route({
    method: 'DELETE',
    path: '/api/orders/feed/config',
    tags: ['Feed v3'],
    summary: 'Delete feed configuration',
    description:
      'Deletes the configuration set up in [Feed v3](https://developers.vtex.com/docs/guides/orders-feed).',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOrdersHookConfig = os
  .route({
    method: 'GET',
    path: '/api/orders/hook/config',
    tags: ['Order hook'],
    summary: 'Get hook configuration',
    description:
      "Retrieves a given hook's configuration details. Learn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook). \r\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
  })
  .input(
    type({ 'clientEmail?': type('string'), 'page?': type('string'), 'per_page?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOrdersHookConfig = os
  .route({
    method: 'POST',
    path: '/api/orders/hook/config',
    tags: ['Order hook'],
    summary: 'Create or update hook configuration',
    description:
      'Configures filtering rules applied to orders hook. Learn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook).\n\r\n\rThere are two types of filtering that can be used: \n\r\n\r - `FromWorkflow`: filters orders by status.\n\r\n\r - `FromOrders`: uses JSONata expressions to filter orders according to any property in the orders JSON document.\n\r\n\r This enables stores to filter delivered orders and orders in which products have been added or removed, for example.\n\r\n\rTo learn more, access the [JSONata documentation](https://docs.jsonata.org/overview.html) and test filtering JSONata expressions with our [expressions API](https://developers.vtex.com/docs/api-reference/orders-api#post-/api/orders/expressions/jsonata).',
  })
  .input(HookConfigurationRequestSchema)
  .output(HookConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiOrdersHookConfig = os
  .route({
    method: 'DELETE',
    path: '/api/orders/hook/config',
    tags: ['Order hook'],
    summary: 'Delete hook configuration',
    description:
      'Deletes a given hook configuration.\n\r\n\rLearn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook).',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
