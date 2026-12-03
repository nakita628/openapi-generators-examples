import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getApiCheckoutPvtConfigurationWindowToChangeSeller: oc.route({
    method: 'GET',
    path: '/api/checkout/pvt/configuration/window-to-change-seller',
    tags: ['Change seller'],
    summary: 'Get window to change seller',
    description:
      'Retrieves a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rThe default period for this window is of 2 days, but it can be configured by the request Update window to change seller.',
  }),
  postApiCheckoutPvtConfigurationWindowToChangeSeller: oc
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
      z.object({
        waitingTime: z
          .int()
          .meta({
            description:
              'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
          }),
      }),
    ),
  getApiOmsPvtAdminReportsCompleted: oc.route({
    method: 'GET',
    path: '/api/oms/pvt/admin/reports/completed',
    tags: ['Export order report'],
    summary: "Export order report with status 'Completed'",
    description:
      'Retrieves a list of all order reports that are `completed`, by `accountName`. Be aware that the scope of the export log is per user. \r\n\r\n> This endpoint is for VTEX internal use, and it is not meant to be used by clients.',
  }),
  getApiOmsPvtAdminReportsInprogress: oc.route({
    method: 'GET',
    path: '/api/oms/pvt/admin/reports/inprogress',
    tags: ['Export order report'],
    summary: "Export order report with status 'In Progress'",
    description:
      'Retrieves a list of all order reports that are `in progress`, by `accountName`. Be aware that the scope of the export log is per user. \r\n\r\n> This endpoint is for VTEX internal use, and it is not meant to be used by clients.',
  }),
  getApiOmsPvtFeedOrdersStatus: oc
    .route({
      method: 'GET',
      path: '/api/oms/pvt/feed/orders/status',
      tags: ['Feed v2 (deprecated)'],
      summary: 'Get feed order status',
      description: 'Get feed order status (deprecated)',
    })
    .input(z.object({ maxLot: z.string().default('{{maxLot}}') })),
  getApiOmsPvtOrders: oc
    .route({
      method: 'GET',
      path: '/api/oms/pvt/orders',
      tags: ['Orders'],
      summary: 'List orders',
      description:
        "Retrieves a list of orders according to the filters described below. \r\n\r\nThe limit of information retrieval is 30 pages, the default number of orders per page is 15 and it is possible to configure it up to 100 using the  `per_page` parameter. \r\n\r\n Be aware that as of October 3rd, 2018, this endpoint will not return the `items` property. \n\r\n\r> This should **not** be used for integrations. Use the [orders Feed or hook](https://developers.vtex.com/docs/guides/orders-feed) for this purpose.\n\r\n\rThis endpoint returns only orders that already have been indexed, which takes approximately four minutes. Because of this, the data retrieved may present inconsistencies. To get live up-to-date information and [build order integrations](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration) use the [orders Feed or hook](https://developers.vtex.com/docs/guides/orders-feed).\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
    })
    .input(
      z.object({
        orderBy: z.string().default('v502556llux-01,asc').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
        f_creationDate: z
          .string()
          .default('creationDate:[2016-01-01T02:00:00.000Z TO 2021-01-01T01:59:59.999Z]'),
        f_hasInputInvoice: z.stringbool().default(false).exactOptional(),
        q: z
          .string()
          .default(
            '- OrderID: v212333lux-02 \r\n- Client email: taylor@email.com \r\n- Client document: 21133355524 \r\n- Client name: Taylor',
          )
          .exactOptional(),
        utc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-2000)
          .exactOptional(),
        f_shippingEstimate: z.string().default('0.days').exactOptional(),
        f_invoicedDate: z
          .string()
          .default('invoicedDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]')
          .exactOptional(),
        f_authorizedDate: z
          .string()
          .default('creationDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]')
          .exactOptional(),
        f_UtmSource: z.string().default('christmas_campaign').exactOptional(),
        f_sellerNames: z.string().default('SellerName').exactOptional(),
        f_callCenterOperatorName: z.string().default('Operator%20Name').exactOptional(),
        f_salesChannel: z.string().default('Main').exactOptional(),
        salesChannelId: z.string().default('1').exactOptional(),
        f_affiliateId: z.string().default('WLM').exactOptional(),
        f_status: z.string().default('ready-for-handling').exactOptional(),
        incompleteOrders: z.stringbool().default(true).exactOptional(),
        f_paymentNames: z.string().default('Visa').exactOptional(),
        f_RnB: z.string().default('Free+Shipping').exactOptional(),
        searchField: z
          .string()
          .default(
            "\r\n- SKU ID: `25` \r\n- Gift List ID: `11223` \r\n- Transaction ID (TID): `54546300238810034995829230012` \r\n- PCI Connector's Transaction ID (TID): `7032909234899834298423209` \r\n- Payment ID (PID): `2` \r\n- Connector's NSU: `2437281`",
          )
          .exactOptional(),
        f_isInstore: z.stringbool().default(true).exactOptional(),
      }),
    ),
  getApiOmsPvtOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/api/oms/pvt/orders/{orderId}',
      tags: ['Orders'],
      summary: 'Get order',
      description:
        'This endpoint retrieves order details by searching a specific order ID or sequence number.\n\r\n\r> The `View order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).\r\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer\'s journey.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "orderId": "1244730712239-01",\r\n    "sequence": "502790",\r\n    "marketplaceOrderId": "",\r\n    "marketplaceServicesEndpoint": null,\r\n    "sellerOrderId": "SLR-1244730712239-01",\r\n    "origin": "Marketplace",\r\n    "affiliateId": "",\r\n    "salesChannel": "1",\r\n    "merchantName": null,\r\n    "status": "payment-approved",\r\n    "statusDescription": "Pagamento Aprovado",\r\n    "value": 2012,\r\n    "creationDate": "2022-07-06T09:11:51.4597231+00:00",\r\n    "lastChange": "2022-07-06T09:12:00.2849749+00:00",\r\n    "orderGroup": "1244730712239",\r\n    "totals": [\r\n        {\r\n            "id": "Items",\r\n            "name": "Total dos Itens",\r\n            "value": 2265\r\n        },\r\n        {\r\n            "id": "Discounts",\r\n            "name": "Total dos Descontos",\r\n            "value": -453\r\n        },\r\n        {\r\n            "id": "Shipping",\r\n            "name": "Total do Frete",\r\n            "value": 200\r\n        },\r\n        {\r\n            "id": "Tax",\r\n            "name": "Total da Taxa",\r\n            "value": 0\r\n        }\r\n    ],\r\n    "items": [\r\n        {\r\n            "uniqueId": "A14AD652AC5D40FBB0137D3ADA3CB800",\r\n            "id": "12",\r\n            "productId": "8",\r\n            "ean": null,\r\n            "lockId": null,\r\n            "itemAttachment": {\r\n                "content": {},\r\n                "name": null\r\n            },\r\n            "attachments": [],\r\n            "quantity": 1,\r\n            "seller": "ppxpssp",\r\n            "name": "Camiseta P Azul",\r\n            "refId": "COP01_P-A",\r\n            "price": 2265,\r\n            "listPrice": 2265,\r\n            "manualPrice": null,\r\n            "priceTags": [\r\n                {\r\n                    "name": "discount@price-d0231eb3-e9a4-47b2-9c74-bc346df11ce4#e9bb430d-30b3-4461-a86e-f66f35b2915d",\r\n                    "value": -453,\r\n                    "isPercentual": false,\r\n                    "identifier": "d0231eb3-e9a4-47b2-9c74-bc346df11ce4",\r\n                    "rawValue": -4.53,\r\n                    "rate": null,\r\n                    "jurisCode": null,\r\n                    "jurisType": null,\r\n                    "jurisName": null\r\n                }\r\n            ],\r\n            "imageUrl": "https://ppxps.vteximg.com.br/arquivos/ids/155407-55-55/EE803C74-37A5-4804-B1A6-9F12D22EA505.png?v=637559269453730000",\r\n            "detailUrl": "/camiseta/p",\r\n            "components": [],\r\n            "bundleItems": [],\r\n            "params": [],\r\n            "offerings": [],\r\n            "sellerSku": "12",\r\n            "priceValidUntil": "2023-07-06T09:11:04.0000000+00:00",\r\n            "commission": 0,\r\n            "tax": 0,\r\n            "preSaleDate": null,\r\n            "additionalInfo": {\r\n                "brandName": "Marca TOP",\r\n                "brandId": "2000001",\r\n                "categoriesIds": "/7/",\r\n                "categories": [\r\n                    {\r\n                        "id": 7,\r\n                        "name": "Roupas"\r\n                    }\r\n                ],\r\n                "productClusterId": "",\r\n                "commercialConditionId": "1",\r\n                "dimension": {\r\n                    "cubicweight": 1.0000,\r\n                    "height": 6.0000,\r\n                    "length": 10.0000,\r\n                    "weight": 4.0000,\r\n                    "width": 8.0000\r\n                },\r\n                "offeringInfo": null,\r\n                "offeringType": null,\r\n                "offeringTypeId": null\r\n            },\r\n            "measurementUnit": "un",\r\n            "unitMultiplier": 1.0000,\r\n            "sellingPrice": 1812,\r\n            "isGift": false,\r\n            "shippingPrice": null,\r\n            "rewardValue": 0,\r\n            "freightCommission": 0,\r\n            "priceDefinition": {\r\n                "sellingPrices": [\r\n                    {\r\n                        "value": 1812,\r\n                        "quantity": 1\r\n                    }\r\n                ],\r\n                "calculatedSellingPrice": 1812,\r\n                "total": 1812\r\n            },\r\n            "taxCode": "1122",\r\n            "parentItemIndex": null,\r\n            "parentAssemblyBinding": null,\r\n            "callCenterOperator": null,\r\n            "serialNumbers": null,\r\n            "assemblies": [],\r\n            "costPrice": null\r\n        }\r\n    ],\r\n    "marketplaceItems": [],\r\n    "clientProfileData": {\r\n        "id": "clientProfileData",\r\n        "email": "0bf94cbf23ff410aaaf7c707dd8a808c@ct.vtex.com.br",\r\n        "firstName": "Paulo",\r\n        "lastName": "Filho",\r\n        "documentType": "cpf",\r\n        "document": "11156703794",\r\n        "phone": "+5521971126360",\r\n        "corporateName": null,\r\n        "tradeName": null,\r\n        "corporateDocument": null,\r\n        "stateInscription": null,\r\n        "corporatePhone": null,\r\n        "isCorporate": false,\r\n        "userProfileId": "ca0695a8-df34-4076-8663-725041930c75",\r\n        "customerClass": null\r\n    },\r\n    "giftRegistryData": null,\r\n    "marketingData": {\r\n        "id": "marketingData",\r\n        "utmSource": null,\r\n        "utmPartner": null,\r\n        "utmMedium": null,\r\n        "utmCampaign": null,\r\n        "coupon": null,\r\n        "utmiCampaign": null,\r\n        "utmipage": null,\r\n        "utmiPart": null,\r\n        "marketingTags": [\r\n            "vtex-subscription"\r\n        ]\r\n    },\r\n    "ratesAndBenefitsData": {\r\n        "id": "ratesAndBenefitsData",\r\n        "rateAndBenefitsIdentifiers": [\r\n            {\r\n                "description": "Desconto de 20% no pedido para assinatura",\r\n                "featured": true,\r\n                "id": "d0231eb3-e9a4-47b2-9c74-bc346df11ce4",\r\n                "name": "Desconto 20% assinante",\r\n                "matchedParameters": {},\r\n                "additionalInfo": null\r\n            }\r\n        ]\r\n    },\r\n    "shippingData": {\r\n        "id": "shippingData",\r\n        "address": {\r\n            "addressType": "residential",\r\n            "receiverName": "Paulo Filho",\r\n            "addressId": "1651158093975",\r\n            "postalCode": "21341-270",\r\n            "city": "Rio de Janeiro",\r\n            "state": "RJ",\r\n            "country": "BRA",\r\n            "street": "Rua Pinto Teles",\r\n            "number": "1",\r\n            "neighborhood": "Praça Seca",\r\n            "complement": null,\r\n            "reference": null,\r\n            "geoCoordinates": [\r\n                -43.350608825683594,\r\n                -22.886520385742188\r\n            ]\r\n        },\r\n        "logisticsInfo": [\r\n            {\r\n                "itemIndex": 0,\r\n                "selectedSla": "Normal",\r\n                "lockTTL": "12d",\r\n                "price": 200,\r\n                "listPrice": 200,\r\n                "sellingPrice": 200,\r\n                "deliveryWindow": null,\r\n                "deliveryCompany": "Transportadora",\r\n                "shippingEstimate": "2bd",\r\n                "shippingEstimateDate": "2022-07-08T09:11:57.8421126+00:00",\r\n                "slas": [\r\n                    {\r\n                        "id": "Normal",\r\n                        "name": "Normal",\r\n                        "shippingEstimate": "2bd",\r\n                        "deliveryWindow": null,\r\n                        "price": 200,\r\n                        "deliveryChannel": "delivery",\r\n                        "pickupStoreInfo": {\r\n                            "additionalInfo": null,\r\n                            "address": null,\r\n                            "dockId": null,\r\n                            "friendlyName": null,\r\n                            "isPickupStore": false\r\n                        },\r\n                        "polygonName": "",\r\n                        "lockTTL": "12d",\r\n                        "pickupPointId": null,\r\n                        "transitTime": "2bd"\r\n                    }\r\n                ],\r\n                "shipsTo": [\r\n                    "BRA"\r\n                ],\r\n                "deliveryIds": [\r\n                    {\r\n                        "courierId": "1",\r\n                        "courierName": "Transportadora",\r\n                        "dockId": "169fe66",\r\n                        "quantity": 1,\r\n                        "warehouseId": "166cb0c",\r\n                        "accountCarrierName": null\r\n                    }\r\n                ],\r\n                "deliveryChannel": "delivery",\r\n                "pickupStoreInfo": {\r\n                    "additionalInfo": null,\r\n                    "address": null,\r\n                    "dockId": null,\r\n                    "friendlyName": null,\r\n                    "isPickupStore": false\r\n                },\r\n                "addressId": "1651158093975",\r\n                "polygonName": "",\r\n                "pickupPointId": null,\r\n                "transitTime": "2bd"\r\n            }\r\n        ],\r\n        "trackingHints": null,\r\n        "selectedAddresses": [\r\n            {\r\n                "addressId": "1651158093975",\r\n                "addressType": "residential",\r\n                "receiverName": "Paulo Filho",\r\n                "street": "Rua Pinto Teles",\r\n                "number": "1",\r\n                "complement": null,\r\n                "neighborhood": "Praça Seca",\r\n                "postalCode": "21341-270",\r\n                "city": "Rio de Janeiro",\r\n                "state": "RJ",\r\n                "country": "BRA",\r\n                "reference": null,\r\n                "geoCoordinates": [\r\n                    -43.350608825683594,\r\n                    -22.886520385742188\r\n                ]\r\n            }\r\n        ]\r\n    },\r\n    "paymentData": {\r\n        "giftCards": [],\r\n        "transactions": [\r\n            {\r\n                "isActive": true,\r\n                "transactionId": "A5BF0F884F314F788F4778B464EE1648",\r\n                "merchantName": "PPXPS",\r\n                "payments": [\r\n                    {\r\n                        "id": "06D8D76D4BD549EF9CC209D969ACBA84",\r\n                        "paymentSystem": "47",\r\n                        "paymentSystemName": "Cash",\r\n                        "value": 2012,\r\n                        "installments": 1,\r\n                        "referenceValue": 2012,\r\n                        "cardHolder": null,\r\n                        "cardNumber": null,\r\n                        "firstDigits": null,\r\n                        "lastDigits": null,\r\n                        "cvv2": null,\r\n                        "expireMonth": null,\r\n                        "expireYear": null,\r\n                        "url": null,\r\n                        "giftCardId": null,\r\n                        "giftCardName": null,\r\n                        "giftCardCaption": null,\r\n                        "redemptionCode": null,\r\n                        "group": "cash",\r\n                        "tid": null,\r\n                        "dueDate": null,\r\n                        "connectorResponses": {},\r\n                        "giftCardProvider": null,\r\n                        "giftCardAsDiscount": null,\r\n                        "koinUrl": null,\r\n                        "accountId": null,\r\n                        "parentAccountId": null,\r\n                        "bankIssuedInvoiceIdentificationNumber": null,\r\n                        "bankIssuedInvoiceIdentificationNumberFormatted": null,\r\n                        "bankIssuedInvoiceBarCodeNumber": null,\r\n                        "bankIssuedInvoiceBarCodeType": null,\r\n                        "billingAddress": null\r\n                    }\r\n                ]\r\n            }\r\n        ]\r\n    },\r\n    "packageAttachment": {\r\n        "packages": []\r\n    },\r\n    "sellers": [\r\n        {\r\n            "id": "ppxpssp",\r\n            "name": "ppxpssp",\r\n            "logo": "",\r\n            "fulfillmentEndpoint": "http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=ppxpssp&affiliateId=SLR&sc=1"\r\n        }\r\n    ],\r\n    "callCenterOperatorData": null,\r\n    "followUpEmail": "0a902f64ba1443c3b26ab5cb0b2aad9e@ct.vtex.com.br",\r\n    "lastMessage": null,\r\n    "hostname": "ppxps",\r\n    "invoiceData": null,\r\n    "changesAttachment": null,\r\n    "openTextField": {\r\n        "value": "Order Created By VTEX Subscription System"\r\n    },\r\n    "roundingError": 0,\r\n    "orderFormId": "3d59650b4e9a447d80ecfac4830926d9",\r\n    "commercialConditionData": null,\r\n    "isCompleted": true,\r\n    "customData": null,\r\n    "storePreferencesData": {\r\n        "countryCode": "BRA",\r\n        "currencyCode": "BRL",\r\n        "currencyFormatInfo": {\r\n            "CurrencyDecimalDigits": 2,\r\n            "CurrencyDecimalSeparator": ",",\r\n            "CurrencyGroupSeparator": ".",\r\n            "CurrencyGroupSize": 3,\r\n            "StartsWithCurrencySymbol": true\r\n        },\r\n        "currencyLocale": 1046,\r\n        "currencySymbol": "R$",\r\n        "timeZone": "E. South America Standard Time"\r\n    },\r\n    "allowCancellation": true,\r\n    "allowEdition": false,\r\n    "isCheckedIn": false,\r\n    "marketplace": null,\r\n    "authorizedDate": "2022-07-06T09:11:56.0006230+00:00",\r\n    "invoicedDate": null,\r\n    "cancelReason": null,\r\n    "itemMetadata": {\r\n        "Items": [\r\n            {\r\n                "Id": "12",\r\n                "Seller": "1",\r\n                "Name": "Camiseta P Azul",\r\n                "SkuName": "P Azul",\r\n                "ProductId": "8",\r\n                "RefId": "COP01_P-A",\r\n                "Ean": null,\r\n                "ImageUrl": "http://ppxps.vteximg.com.br/arquivos/ids/155407-55-55/EE803C74-37A5-4804-B1A6-9F12D22EA505.png?v=637559269453730000",\r\n                "DetailUrl": "/camiseta/p",\r\n                "AssemblyOptions": []\r\n            }\r\n        ]\r\n    },\r\n    "subscriptionData": {\r\n        "SubscriptionGroupId": "C191822AF072C7508F9BBBC655FE8E60",\r\n        "Subscriptions": [\r\n            {\r\n                "ExecutionCount": 274,\r\n                "PriceAtSubscriptionDate": 2265.0,\r\n                "ItemIndex": 0,\r\n                "Plan": {\r\n                    "type": "RECURRING_PAYMENT",\r\n                    "frequency": {\r\n                        "periodicity": "DAILY",\r\n                        "interval": 1\r\n                    },\r\n                    "validity": {\r\n                        "begin": "2021-10-05T00:00:00.0000000+00:00",\r\n                        "end": null\r\n                    }\r\n                }\r\n            }\r\n        ]\r\n    },\r\n    "taxData": null,\r\n    "checkedInPickupPointId": null,\r\n    "cancellationData": null\r\n}\r\n```',
    })
    .input(z.object({ orderId: z.string().meta({ examples: ['1172452900788-01 or seq501456'] }) }))
    .output(
      z
        .object({
          affiliateId: z
            .string()
            .meta({
              description:
                'Three letter code identifying the marketplace where the order was placed.',
            })
            .exactOptional(),
          allowCancellation: z
            .boolean()
            .meta({ description: 'Indicates whether cancelation is allowed for the order.' })
            .exactOptional(),
          allowEdition: z
            .boolean()
            .meta({ description: 'Indicates whether edition is allowed for the order.' })
            .exactOptional(),
          approvedBy: z
            .string()
            .nullable()
            .meta({ description: 'User that approved the order, in case of manual approval.' })
            .exactOptional(),
          authorizedDate: z
            .string()
            .meta({ description: 'Date in which the order was authorized in UTC.' })
            .exactOptional(),
          callCenterOperatorData: z.string().nullable().exactOptional(),
          cancelReason: z
            .string()
            .nullable()
            .meta({ description: 'Reason for cancelation.' })
            .exactOptional(),
          cancelledBy: z
            .string()
            .nullable()
            .meta({ description: 'User that canceled the order.' })
            .exactOptional(),
          changesAttachment: ChangesAttachmentSchema.exactOptional(),
          clientProfileData: ClientProfileDataSchema.exactOptional(),
          commercialConditionData: z.string().nullable().exactOptional(),
          creationDate: z
            .string()
            .nullable()
            .meta({ description: 'Creation date.' })
            .exactOptional(),
          customData: z.string().nullable().exactOptional(),
          emailTracked: z.string().meta({ description: 'Email tracked.' }).exactOptional(),
          followUpEmail: z.string().exactOptional(),
          giftRegistryData: z.string().nullable().exactOptional(),
          hostname: z.string().exactOptional(),
          invoiceData: z
            .object({})
            .nullable()
            .meta({ description: "Information pertinent to the order's invoice." })
            .exactOptional(),
          invoicedDate: z
            .string()
            .nullable()
            .meta({ description: 'Date in which the order was invoiced in UTC.' })
            .exactOptional(),
          isCheckedIn: z
            .boolean()
            .meta({ description: 'Indicates whether client is checked in.' })
            .exactOptional(),
          isCompleted: z.boolean().exactOptional(),
          items: z
            .array(
              z.object({
                additionalInfo: z
                  .object({
                    brandId: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                    brandName: z.string().meta({ description: 'Brand name.' }).exactOptional(),
                    dimension: z
                      .object({
                        cubicweight: z
                          .number()
                          .meta({ description: "The item's cubic weight." })
                          .exactOptional(),
                        height: z
                          .number()
                          .meta({ description: "The item's height." })
                          .exactOptional(),
                        length: z
                          .number()
                          .meta({ description: "The item's length." })
                          .exactOptional(),
                        weight: z
                          .number()
                          .meta({ description: "The item's weight." })
                          .exactOptional(),
                        width: z
                          .number()
                          .meta({ description: "The item's width." })
                          .exactOptional(),
                      })
                      .meta({ description: 'Dimension of the item.' })
                      .exactOptional(),
                    offeringInfo: z
                      .string()
                      .nullable()
                      .meta({ description: 'Offering information.' })
                      .exactOptional(),
                    offeringType: z
                      .string()
                      .nullable()
                      .meta({ description: 'Offering type.' })
                      .exactOptional(),
                    offeringTypeId: z
                      .string()
                      .nullable()
                      .meta({ description: 'Offering type ID.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Additional information.' })
                  .exactOptional(),
                attachments: z
                  .array(z.string())
                  .meta({ description: 'Array containing information on attachments.' })
                  .exactOptional(),
                availability: z.string().meta({ description: 'Availability' }).exactOptional(),
                bundleItems: z
                  .array(
                    z.object({
                      id: z.int().meta({ description: 'Service identifier.' }).exactOptional(),
                      name: z.string().meta({ description: 'Name.' }).exactOptional(),
                      price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                      type: z.string().meta({ description: 'Type' }).exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Information on services sold along with the SKU. Example: a gift package.',
                  })
                  .exactOptional(),
                detailUrl: z.string().meta({ description: 'Detail URL.' }).exactOptional(),
                ean: z
                  .string()
                  .nullable()
                  .meta({ description: 'European Article Number.' })
                  .exactOptional(),
                id: z.string().meta({ description: 'ID.' }).exactOptional(),
                imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
                isGift: z
                  .boolean()
                  .nullable()
                  .meta({ description: 'Indicates whether item is a gift.' })
                  .exactOptional(),
                listPrice: z
                  .int()
                  .nullable()
                  .meta({ description: 'List price in cents.' })
                  .exactOptional(),
                manualPrice: z
                  .int()
                  .nullable()
                  .meta({ description: 'Manual price in cents.' })
                  .exactOptional(),
                manualPriceAppliedBy: z
                  .string()
                  .meta({ description: 'User that applied the manual price, if that is the case.' })
                  .exactOptional(),
                manufacturerCode: z
                  .string()
                  .meta({ description: 'Manufacturer code.' })
                  .exactOptional(),
                measurementUnit: z
                  .string()
                  .meta({ description: 'Measurement unit' })
                  .exactOptional(),
                modalType: z.string().meta({ description: 'Modal type.' }).exactOptional(),
                name: z.string().meta({ description: 'Name.' }).exactOptional(),
                parentAssemblyBinding: z
                  .string()
                  .nullable()
                  .meta({ description: 'Parent assembly binding.' })
                  .exactOptional(),
                parentItemIndex: z
                  .int()
                  .nullable()
                  .meta({ description: 'Parent item index.' })
                  .exactOptional(),
                preSaleDate: z
                  .string()
                  .nullable()
                  .meta({ description: 'Presale date.' })
                  .exactOptional(),
                price: z.int().nullable().meta({ description: 'Price in cents.' }).exactOptional(),
                priceDefinition: z
                  .object({
                    calculatedSellingPrice: z
                      .int()
                      .meta({ description: 'Calculated selling price in cents.' })
                      .exactOptional(),
                    sellingPrices: z
                      .array(
                        z.object({
                          quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                          value: z.int().meta({ description: 'Value in cents.' }).exactOptional(),
                        }),
                      )
                      .meta({ description: 'Selling prices.' })
                      .exactOptional(),
                    total: z.int().meta({ description: 'Total in cents.' }).exactOptional(),
                  })
                  .meta({ description: 'Price information.' })
                  .exactOptional(),
                priceTags: z
                  .array(
                    z.object({
                      identifier: z
                        .string()
                        .meta({ description: 'Price tag identifier.' })
                        .exactOptional(),
                      isPercentual: z
                        .boolean()
                        .meta({
                          description:
                            'Indicates whether price tag value is applied through a percentage.',
                        })
                        .exactOptional(),
                      name: z.string().meta({ description: 'Name.' }).exactOptional(),
                      rawValue: z.int().meta({ description: 'Raw value.' }).exactOptional(),
                      value: z.int().meta({ description: 'Value.' }).exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                  })
                  .exactOptional(),
                priceValidUntil: z
                  .string()
                  .nullable()
                  .meta({ description: 'Price expiration date and time.' })
                  .exactOptional(),
                productCategories: z
                  .object({
                    '{ID}': z
                      .string()
                      .meta({
                        description: 'Product category corresponding to the ID in the field key.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Object, where each field is an ID from `productCategoryIds.',
                  })
                  .exactOptional(),
                productCategoryIds: z
                  .string()
                  .meta({ description: 'Product category IDs.' })
                  .exactOptional(),
                productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                productRefId: z.string().meta({ description: 'Product Ref ID.' }).exactOptional(),
                quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                refId: z.string().meta({ description: 'Ref ID.' }).exactOptional(),
                rewardValue: z
                  .int()
                  .nullable()
                  .meta({ description: 'Reward value in cents.' })
                  .exactOptional(),
                seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                sellerChain: z
                  .array(z.string().meta({ description: 'Seller.' }))
                  .meta({
                    description:
                      'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                  })
                  .exactOptional(),
                sellingPrice: z
                  .int()
                  .nullable()
                  .meta({
                    description:
                      'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                  })
                  .exactOptional(),
                skuName: z.string().meta({ description: 'SKU name.' }).exactOptional(),
                tax: z
                  .int()
                  .nullable()
                  .meta({ description: 'Tax value in cents.' })
                  .exactOptional(),
                uniqueId: z
                  .string()
                  .meta({ description: "Order's item unique ID." })
                  .exactOptional(),
                unitMultiplier: z.int().meta({ description: 'Unit multiplier' }).exactOptional(),
              }),
            )
            .meta({ description: 'Information on each item in the order.' })
            .exactOptional(),
          lastChange: z
            .string()
            .nullable()
            .meta({ description: 'Date of last change.' })
            .exactOptional(),
          lastMessage: z.string().nullable().exactOptional(),
          marketingData: z.string().nullable().exactOptional(),
          marketplace: MarketplaceSchema.exactOptional(),
          marketplaceItems: z
            .array(z.string())
            .meta({ description: 'Marketplace items.' })
            .exactOptional(),
          marketplaceOrderId: z
            .string()
            .nullable()
            .meta({ description: 'ID of the order in the marketplace.' })
            .exactOptional(),
          marketplaceServicesEndpoint: z
            .string()
            .nullable()
            .meta({ description: 'Marketplace endpoint for post purchase communication.' })
            .exactOptional(),
          merchantName: z
            .string()
            .nullable()
            .meta({ description: 'Merchant name.' })
            .exactOptional(),
          openTextField: z.string().nullable().exactOptional(),
          orderFormId: z.string().exactOptional(),
          orderGroup: z.string().nullable().meta({ description: 'Order group.' }).exactOptional(),
          orderId: z.string().meta({ description: 'Order ID.' }).exactOptional(),
          origin: z.string().nullable().meta({ description: 'Origin.' }).exactOptional(),
          packageAttachment: z
            .object({
              packages: z
                .array(
                  z.object({
                    cfop: z
                      .string()
                      .meta({ description: 'Fiscal operation code.' })
                      .exactOptional(),
                    courier: z
                      .string()
                      .meta({
                        description:
                          'The name of the carrier responsible for delivering the order.',
                      })
                      .exactOptional(),
                    courierStatus: z
                      .string()
                      .meta({ description: 'Courier status.' })
                      .exactOptional(),
                    embeddedInvoice: z
                      .string()
                      .meta({ description: 'Embedded voice in XML.' })
                      .exactOptional(),
                    invoiceKey: z.string().meta({ description: 'Invoice key.' }).exactOptional(),
                    invoiceNumber: z
                      .string()
                      .meta({ description: 'Number that identifies the invoice.' })
                      .exactOptional(),
                    invoiceUrl: z
                      .string()
                      .nullable()
                      .meta({ description: 'Invoice URL.' })
                      .exactOptional(),
                    invoiceValue: z
                      .int()
                      .meta({ description: 'Invoice value in cents.' })
                      .exactOptional(),
                    issuanceDate: z
                      .string()
                      .meta({ description: 'Issuance date.' })
                      .exactOptional(),
                    items: z
                      .array(
                        z.object({
                          description: z
                            .string()
                            .meta({ description: 'Description.' })
                            .exactOptional(),
                          itemIndex: z
                            .int()
                            .meta({
                              description:
                                'Item index in reference to the position of the item in the `items` array.',
                            })
                            .exactOptional(),
                          price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                          quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                          unitMultiplier: z
                            .number()
                            .meta({ description: 'Unit multiplier.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Information on each item in the package.' })
                      .exactOptional(),
                    restitutions: z
                      .object({
                        refund: z
                          .object({
                            items: z
                              .array(
                                z.object({
                                  itemIndex: z
                                    .string()
                                    .meta({
                                      description:
                                        'Item index corresponding to the position of the item in the main `items` array.',
                                    })
                                    .exactOptional(),
                                  quantity: z
                                    .int()
                                    .meta({ description: 'Quantity.' })
                                    .exactOptional(),
                                }),
                              )
                              .meta({ description: 'Information on items.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Information on refunds.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
                      })
                      .exactOptional(),
                    trackingNumber: z
                      .string()
                      .meta({
                        description:
                          'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
                      })
                      .exactOptional(),
                    trackingUrl: z.string().meta({ description: 'Tracking URL.' }).exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description: 'Invoice type `Output` for sales and `Input` for returns.',
                      })
                      .exactOptional(),
                    volumes: z
                      .int()
                      .meta({ description: 'Quantity of packages involved in the order.' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Information on each package.' })
                .exactOptional(),
            })
            .meta({ description: 'Package attachment.', examples: [{ packages: [] }] })
            .exactOptional(),
          paymentData: PaymentDataSchema.exactOptional(),
          ratesAndBenefitsData: RatesAndBenefitsDataSchema.exactOptional(),
          roundingError: z.int32().exactOptional(),
          salesChannel: z
            .string()
            .nullable()
            .meta({ description: 'Sales channel.' })
            .exactOptional(),
          sellerOrderId: z
            .string()
            .nullable()
            .meta({ description: 'Seller order ID.' })
            .exactOptional(),
          sellers: z.array(SellerSchema).meta({ description: '' }).exactOptional(),
          sequence: z.string().nullable().meta({ description: 'Sequence number.' }).exactOptional(),
          shippingData: ShippingDataSchema.exactOptional(),
          status: z.string().meta({ description: 'Status in the order workflow.' }).exactOptional(),
          statusDescription: z
            .string()
            .meta({
              description:
                '`Deprecated`. Status description which is displayed on the Admin panel.',
            })
            .exactOptional(),
          storePreferencesData: StorePreferencesDataSchema.exactOptional(),
          totals: z
            .array(
              z.object({
                id: z.string().meta({ description: "Order's total ID." }).exactOptional(),
                name: z.string().meta({ description: "Order's total name." }).exactOptional(),
                value: z.int32().meta({ description: "Order's total value." }).exactOptional(),
              }),
            )
            .meta({ description: "Information on each of the order's totals." })
            .exactOptional(),
          value: z.int32().nullable().meta({ description: 'Value in cents.' }).exactOptional(),
        })
        .meta({
          examples: [
            {
              affiliateId: '',
              allowCancellation: false,
              allowEdition: false,
              approvedBy: "Person's name",
              authorizedDate: '2019-01-28T20:33:04+00:00',
              callCenterOperatorData: null,
              cancelReason: 'Explanation for cancellation',
              cancelledBy: "Person's name",
              changesAttachment: {
                changesData: [
                  {
                    discountValue: 3290,
                    incrementValue: 0,
                    itemsAdded: [],
                    itemsRemoved: [
                      {
                        id: '1234568358',
                        name: 'Bay Max L',
                        price: 3290,
                        quantity: 1,
                        unitMultiplier: null,
                      },
                    ],
                    reason: 'Blah',
                    receipt: {
                      date: '2019-02-06T20:46:04.4003606+00:00',
                      orderId: 'v5195004lux-01',
                      receipt: '029f9ab8-751a-4b1e-bf81-7dd25d14b49b',
                    },
                  },
                ],
                id: 'changeAttachment',
              },
              clientProfileData: {
                corporateDocument: null,
                corporateName: null,
                corporatePhone: null,
                customerClass: null,
                document: '11047867702',
                documentType: 'cpf',
                email: 'rodrigo.cunha@vtex.com.br',
                firstName: 'Rodrigo',
                id: 'clientProfileData',
                isCorporate: false,
                lastName: 'VTEX',
                phone: '+5521972321094',
                stateInscription: null,
                tradeName: null,
                userProfileId: '5a3692de-358a-4bea-8885-044bce33bb93',
              },
              commercialConditionData: null,
              creationDate: '2019-01-28T20:09:43.899958+00:00',
              customData: null,
              emailTracked: 'a27499cad31f42b7a771ae34f57c8358@ct.vtex.com.br',
              followUpEmail: '7bf3a59bbc56402c810bda9521ba449e@ct.vtex.com.br',
              giftRegistryData: null,
              hostname: 'luxstore',
              invoiceData: null,
              invoicedDate: null,
              isCheckedIn: false,
              isCompleted: true,
              items: [
                {
                  additionalInfo: {
                    brandId: '2000023',
                    brandName: 'VTEX',
                    categoriesIds: '/1/',
                    commercialConditionId: '5',
                    dimension: {
                      cubicweight: 0.7031,
                      height: 15,
                      length: 15,
                      weight: 15,
                      width: 15,
                    },
                    offeringInfo: null,
                    offeringType: null,
                    offeringTypeId: null,
                    productClusterId: '135,142',
                  },
                  assemblies: [],
                  attachmentOfferings: [
                    {
                      name: 'vtex.subscription.weekly',
                      required: false,
                      schema: {
                        'vtex.subscription.key.frequency': {
                          Domain: [' 1 week', ' 2 week', ' 3 week', ' 4 week'],
                          MaximumNumberOfCharacters: 7,
                        },
                      },
                    },
                  ],
                  attachments: [],
                  bundleItems: [],
                  callCenterOperator: 'callCenterOp5473869',
                  commission: 0,
                  components: [],
                  costPrice: 52,
                  detailUrl: '/bay-max-9429485/p',
                  ean: '21394871239',
                  freightCommission: 0,
                  id: '1234568358',
                  imageUrl:
                    'http://luxstore.vteximg.com.br/arquivos/ids/159263-55-55/image-cc1aed75cbfa424a85a94900be3eacec.jpg?v=636795432619830000',
                  isGift: false,
                  itemAttachment: { content: {}, name: null },
                  listPrice: 3290,
                  lockId: '00-v5195004lux-01',
                  manualPrice: null,
                  measurementUnit: 'un',
                  name: 'Bay Max L',
                  offerings: [],
                  params: [],
                  parentAssemblyBinding: null,
                  parentItemIndex: null,
                  preSaleDate: null,
                  price: 3290,
                  priceDefinitions: {
                    calculatedSellingPrice: 99,
                    sellingPrices: [{ quantity: 1, value: 99 }],
                    total: 99,
                  },
                  priceTags: [],
                  priceValidUntil: null,
                  productId: '9429485',
                  quantity: 1,
                  refId: 'BIGHEROBML',
                  rewardValue: 0,
                  seller: '1',
                  sellerSku: '1234568358',
                  sellingPrice: 3290,
                  serialNumbers: '3',
                  shippingPrice: null,
                  tax: 0,
                  taxCode: null,
                  uniqueId: '87F0945396994B349158C7D9C9941442',
                  unitMultiplier: 1,
                },
              ],
              lastChange: '2019-02-06T20:46:11.7010747+00:00',
              lastMessage: null,
              marketingData: 'marketing data',
              marketplace: {
                baseURL: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
                isCertified: null,
                name: 'luxstore',
              },
              marketplaceItems: [],
              marketplaceOrderId: '',
              marketplaceServicesEndpoint: 'http://oms.vtexinternal.com.br/api/oms?an=luxstore',
              merchantName: null,
              openTextField: null,
              orderFormId: 'caae7471333e403f959fa5fd66951340',
              orderGroup: null,
              orderId: 'v5195004lux-01',
              origin: 'Marketplace',
              packageAttachment: { packages: [] },
              paymentData: {
                transactions: [
                  {
                    isActive: true,
                    merchantName: 'luxstore',
                    payments: [
                      {
                        accountId: '5BC5C6B417FE432AB971B1D399F190C9',
                        bankIssuedInvoiceBarCodeNumber:
                          '325349573975945245345439573421443986734065',
                        bankIssuedInvoiceBarCodeType: 'i25',
                        bankIssuedInvoiceIdentificationNumber:
                          '23797770100000019003099260100022107500729050',
                        bankIssuedInvoiceIdentificationNumberFormatted:
                          '32534.95739 75945.24534 54395.734214 5',
                        billingAddress: {},
                        cardHolder: null,
                        cardNumber: null,
                        connectorResponses: {
                          Message: 'logMessage',
                          ReturnCode: '200',
                          Tid: '94857956',
                          authId: '857956',
                        },
                        cvv2: null,
                        dueDate: '2019-02-02',
                        expireMonth: null,
                        expireYear: null,
                        firstDigits: null,
                        giftCardAsDiscount: false,
                        giftCardCaption: null,
                        giftCardId: null,
                        giftCardName: null,
                        giftCardProvider: 'presentCard',
                        group: 'bankInvoice',
                        id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                        installments: 1,
                        koinUrl: 'koinURL',
                        lastDigits: null,
                        parentAccountId: '5BC5C6B417FE432AB971B1D399F190C9',
                        paymentSystem: '6',
                        paymentSystemName: 'Boleto Bancário',
                        redemptionCode: null,
                        referenceValue: 4450,
                        tid: null,
                        url: 'https://luxstore.vtexpayments.com.br:443/BankIssuedInvoice/Transaction/418213DE29634837A63DD693A937A696/Payment/D3DEECAB3C6C4B9EAF8EF4C1FE062FF3/Installment/{Installment}',
                        value: 4450,
                      },
                    ],
                    transactionId: '418213DE29634837A63DD693A937A696',
                  },
                ],
              },
              ratesAndBenefitsData: { id: 'ratesAndBenefitsData', rateAndBenefitsIdentifiers: [] },
              roundingError: 0,
              salesChannel: '1',
              sellerOrderId: '00-v5195004lux-01',
              sellers: [
                {
                  fulfillmentEndpoint:
                    'http://fulfillment.vtexcommerce.com.br/api/fulfillment?an=accountName',
                  id: '1',
                  logo: 'https://sellersLogo/images.png',
                  name: 'Loja do Suporte',
                },
              ],
              sequence: '502556',
              shippingData: {
                address: {
                  addressId: '-1425945657910',
                  addressType: 'residential',
                  city: 'Rio de Janeiro',
                  complement: '3',
                  country: 'BRA',
                  entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                  geoCoordinates: [],
                  neighborhood: 'Botafogo',
                  number: '300',
                  postalCode: '22250-040',
                  receiverName: 'Rodrigo Cunha',
                  reference: null,
                  state: 'RJ',
                  street: 'Praia de Botafogo',
                  versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                },
                id: 'shippingData',
                logisticsInfo: [
                  {
                    addressId: '-1425945657910',
                    deliveryChannel: 'delivery',
                    deliveryChannels: [{ id: 'delivery', stockBalance: 0 }],
                    deliveryCompany: 'Todos os CEPS',
                    deliveryIds: [
                      {
                        accountCarrierName: 'recorrenciaqa',
                        courierId: '197a56f',
                        courierName: 'Todos os CEPS',
                        dockId: '1',
                        kitItemDetails: [],
                        quantity: 1,
                        warehouseId: '1_1',
                      },
                    ],
                    deliveryWindow: null,
                    entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                    itemIndex: 0,
                    listPrice: 1160,
                    lockTTL: '10d',
                    pickupPointId: '1_VTEX-RJ',
                    pickupStoreInfo: {
                      additionalInfo: null,
                      address: null,
                      dockId: null,
                      friendlyName: null,
                      isPickupStore: false,
                    },
                    polygonName: 'region86',
                    price: 1160,
                    selectedSla: 'Normal',
                    sellingPrice: 1160,
                    shippingEstimate: '5bd',
                    shippingEstimateDate: '2019-02-04T20:33:46.4595004+00:00',
                    shipsTo: ['BRA'],
                    slas: [
                      {
                        deliveryChannel: 'delivery',
                        deliveryWindow: null,
                        id: 'Normal',
                        lockTTL: '12d',
                        name: 'Normal',
                        pickupDistance: 0,
                        pickupPointId: 'store45',
                        pickupStoreInfo: {
                          additionalInfo: null,
                          address: null,
                          dockId: null,
                          friendlyName: null,
                          isPickupStore: false,
                        },
                        polygonName: 'region45',
                        price: 1160,
                        shippingEstimate: '5bd',
                        transitTime: '3d',
                      },
                      {
                        deliveryChannel: 'delivery',
                        deliveryWindow: null,
                        id: 'Expressa',
                        lockTTL: '12d',
                        name: 'Expressa',
                        pickupDistance: 0,
                        pickupPointId: 'store45',
                        pickupStoreInfo: {
                          additionalInfo: null,
                          address: null,
                          dockId: null,
                          friendlyName: null,
                          isPickupStore: false,
                        },
                        polygonName: 'region45',
                        price: 1160,
                        shippingEstimate: '5bd',
                        transitTime: '3d',
                      },
                      {
                        deliveryChannel: 'delivery',
                        deliveryWindow: null,
                        id: 'Quebra Kit',
                        lockTTL: '12d',
                        name: 'Quebra Kit',
                        pickupDistance: 0,
                        pickupPointId: 'store45',
                        pickupStoreInfo: {
                          additionalInfo: null,
                          address: null,
                          dockId: null,
                          friendlyName: null,
                          isPickupStore: false,
                        },
                        polygonName: 'region45',
                        price: 1392,
                        shippingEstimate: '2bd',
                        transitTime: '3d',
                      },
                      {
                        deliveryChannel: 'delivery',
                        deliveryWindow: null,
                        id: 'Sob Encomenda',
                        lockTTL: '12d',
                        name: 'Sob Encomenda',
                        pickupDistance: 0,
                        pickupPointId: 'store45',
                        pickupStoreInfo: {
                          additionalInfo: null,
                          address: null,
                          dockId: null,
                          friendlyName: null,
                          isPickupStore: false,
                        },
                        polygonName: 'region45',
                        price: 1392,
                        shippingEstimate: '32bd',
                        transitTime: '3d',
                      },
                    ],
                    transitTime: '3d',
                    versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                  },
                ],
                selectedAddresses: [
                  {
                    addressId: '-1425945657910',
                    addressType: 'residential',
                    city: 'Rio de Janeiro',
                    complement: '10',
                    country: 'BRA',
                    entityId: 'eabfb564-99d6-40d8-bd6c-bddbd4990aad',
                    geoCoordinates: [],
                    neighborhood: 'Botafogo',
                    number: '518',
                    postalCode: '22250-040',
                    receiverName: 'Rodrigo Cunha',
                    reference: null,
                    state: 'RJ',
                    street: 'Praia de Botafogo',
                    versionId: 'e9c3bec2-125d-4b96-a021-316c3aa9f14f',
                  },
                ],
                trackingHints: null,
              },
              status: 'handling',
              statusDescription: 'Preparando Entrega',
              storePreferencesData: {
                countryCode: 'BRA',
                currencyCode: 'BRL',
                currencyFormatInfo: {
                  CurrencyDecimalDigits: 2,
                  CurrencyDecimalSeparator: ',',
                  CurrencyGroupSeparator: '.',
                  CurrencyGroupSize: 3,
                  StartsWithCurrencySymbol: true,
                },
                currencyLocale: 1046,
                currencySymbol: 'R$',
                timeZone: 'E. South America Standard Time',
              },
              totals: [
                { id: 'Items', name: 'Total dos Itens', value: 3290 },
                { id: 'Discounts', name: 'Total dos Descontos', value: 0 },
                { id: 'Shipping', name: 'Total do Frete', value: 1160 },
                { id: 'Tax', name: 'Total da Taxa', value: 0 },
                { id: 'Change', name: 'Total das mudanças', value: -3290 },
              ],
              value: 1160,
            },
          ],
        }),
    ),
  postApiOmsPvtOrdersOrderIdCancel: oc
    .route({
      method: 'POST',
      path: '/api/oms/pvt/orders/{orderId}/cancel',
      tags: ['Orders'],
      summary: 'Cancel order',
      description:
        'You should use this endpoint to cancel an order by its order identification number (the `orderId`).\n\nA common scenario is one where the seller has a problem with the order fulfillment and needs to request the order cancellation to the marketplace. To do this, the seller would need to make this request, passing the `orderId` in the URL.\n\nYou should expect a response with the date when the notification was received, the orderId, and a receipt protocol code.\n\nBe aware that if the order status is already `Invoiced`, the order can only be canceled if—before using this request—you send a return invoice through the [Order Invoice Notification endpoint](https://developers.vtex.com/reference/invoice#invoicenotification).\n\r\n\r> The `Cancel order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).',
    })
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        reason: z
          .string()
          .default('Unexpected stock shortage')
          .meta({ description: 'Reason for cancelling the order.' })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          date: z
            .string()
            .meta({ description: 'Date and time when the notification was received.' })
            .exactOptional(),
          orderId: z
            .string()
            .meta({ description: 'Identification of the order in the seller.' })
            .exactOptional(),
          receipt: z
            .string()
            .meta({ description: 'Protocol code generated by the update. It may be `null`.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              date: '2014-02-07T15:22:56.7612218-02:00',
              orderId: '123543123',
              receipt: '38e0e47da2934847b489216d208cfd91',
            },
          ],
        }),
    ),
  postApiOmsPvtOrdersOrderIdChanges: oc
    .route({
      method: 'POST',
      path: '/api/oms/pvt/orders/{orderId}/changes',
      tags: ['Orders'],
      summary: 'Register change on order',
      description:
        "\r\n> Timeout settings\r\n>\r\n> This is a synchronous API, which means the application requests data and waits until a value is returned. This behavior can cause timeout errors; to avoid them, we recommend setting the timeout in 20 seconds.\r\n\r\n This request allows [changing an order](https://help.vtex.com/en/tutorial/changing-items-from-a-completed-order--tutorials_190) by:\n\r- Adding items to an order\n\r- Removing items from an order\n\r- Applying discounts to the total value of the order\n\r- Incrementing the total value of the order. \n\nIn those scenarios of order changes, it is possible to insert a [Partial invoice](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe). The total value of the order will be updated after the insertion of the invoice, even when there is a partial invoice scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic. \n\r\n\rThis action can only be done for orders in these status:\n\r- `handling`\n\r- `waiting-for-fulfillment` \n\r\n\r> The `Change order` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).",
    })
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        discountValue: z
          .int32()
          .default(100)
          .meta({
            description:
              'This field can be used to apply a discount to the total value of the order. Value in cents.',
          }),
        incrementValue: z
          .int32()
          .default(100)
          .meta({
            description:
              'This field can be used to increment the total value of the order. Value in cents.',
          }),
        itemsAdded: z
          .array(
            z.object({
              id: z.string().default('0').meta({ description: 'Product ID of the item.' }),
              price: z.int32().default(2499).meta({ description: 'Price of the item in cents.' }),
              quantity: z.int32().default(1).meta({ description: 'Amount of items to be added.' }),
            }),
          )
          .meta({ description: 'List of items that should be added to the order.' })
          .exactOptional(),
        itemsRemoved: z
          .array(
            z.object({
              id: z.string().default('0').meta({ description: 'Product ID of the item.' }),
              price: z.int32().default(2499).meta({ description: 'Price of the item in cents.' }),
              quantity: z
                .int32()
                .default(1)
                .meta({ description: 'Amount of items to be removed.' }),
            }),
          )
          .meta({ description: 'List of items that should be removed from the order.' })
          .exactOptional(),
        reason: z
          .string()
          .default('Stock shortage')
          .meta({
            description:
              'Reason for order change. This may be shown to the shopper in the UI or transactional emails.',
          }),
        requestId: z
          .string()
          .default('change-request-0123')
          .meta({
            description:
              'Request identification of the change. Only the first change made with each `requestId` will be effective on a given order. Use different IDs for different changes to the same order.',
          }),
      }),
    )
    .output(RegisterChangeSchema),
  getApiOmsPvtOrdersOrderIdConversationMessage: oc
    .route({
      method: 'GET',
      path: '/api/oms/pvt/orders/{orderId}/conversation-message',
      tags: ['Conversation'],
      summary: 'Retrieve order conversation',
      description: 'List all order conversations of an order by its order ID.',
    })
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    ),
  postApiOmsPvtOrdersOrderIdInteractions: oc
    .route({
      method: 'POST',
      path: '/api/oms/pvt/orders/{orderId}/interactions',
      tags: ['Orders'],
      summary: 'Add log in orders',
      description: 'Add a Log in Interactions Order Array.',
    })
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        message: z.string(),
        source: z.string(),
      }),
    ),
  postApiOmsPvtOrdersOrderIdInvoice: oc
    .route({
      method: 'POST',
      path: '/api/oms/pvt/orders/{orderId}/invoice',
      tags: ['Invoice'],
      summary: 'Order invoice notification',
      description:
        "Entering the [invoice in the order](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/2WgQrlHTyVo4hLjhUs1LMT) is a required step for its [status](https://help.vtex.com/en/tutorial/order-flow-and-status--tutorials_196#order-status-details) to change to Invoiced - a sign that the order has been successfully completed. Remember that once an order is read as invoiced by the system, this status cannot be changed. \n\nThe total value of the order will be updated after the insertion of the invoice, even when there's a [Partial invoice](https://help.vtex.com/en/tracks/orders--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic. \n\nWe strongly recommend that you always send the object of the invoiced items. With this practice, rounding errors will be avoided. \n\nWhen returning items, an input invoice must be sent through this call. For that, the `type` field should be filled in with `input`. \n\nIt is not allowed to use the same `invoiceNumber` in more than one request to the Order Invoice Notification endpoint.\n\nFor marketplace integrations: once the order is invoiced, the seller should use this request to send the invoice information to the marketplace. Be aware that this endpoint is also used by the seller to send the order tracking information. This, however, should be done in a separate moment, once the seller has the tracking information.  \n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).\n\r\n\r> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
    })
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        courier: z
          .string()
          .nullable()
          .meta({
            description:
              'The name of the carrier responsible for delivering the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
          })
          .exactOptional(),
        dispatchedDate: z
          .string()
          .nullable()
          .default('2019-02-08T13:16:13.4617653+00:00')
          .meta({ description: 'Order dispatch date. May be `null`.' })
          .exactOptional(),
        embeddedInvoice: z
          .string()
          .nullable()
          .default(
            '<NFe>\r\n<infNFe Id="NFe34687999999090910270550010000000015180000000000" versao="1.10">\r\n<ide>\r\n<cUF>37</cUF>\r\n<cNF>000005177</cNF>\r\n<natOp>Venda a vista</natOp>\r\n<indPag>0</indPag>\r\n<mod>55</mod>\r\n<serie>1</serie>\r\n<nNF>1</nNF>\r\n<dEmi>2018-07-06</dEmi>\r\n<dSaiEnt>2018-07-06</dSaiEnt>\r\n<tpNF>0</tpNF>\r\n<cMunFG>79950308</cMunFG>\r\n<tpImp>1</tpImp>\r\n<tpEmis>1</tpEmis>\r\n<cDV>3</cDV>\r\n<tpAmb>2</tpAmb>\r\n<finNFe>1</finNFe>\r\n<procEmi>0</procEmi>\r\n<verProc>NF-eletronica.com</verProc>\r\n</ide>\r\n<emit>\r\n<CNPJ>99999090998760</CNPJ>\r\n<xNome>NF-e Associacao NF-e</xNome>\r\n<xFant>NF-e</xFant>\r\n<enderEmit>\r\n<xLgr>Rua Central</xLgr>\r\n<nro>100</nro>\r\n<xCpl>Fundos</xCpl>\r\n<xBairro>Distrito Industrial</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Município</xMun>\r\n<UF>SP</UF>\r\n<CEP>0000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>Brasil</xPais>\r\n<fone>1733021717</fone>\r\n</enderEmit>\r\n<IE>123456789012</IE>\r\n</emit>\r\n<dest>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>DISTRIBUIDORA DE AGUAS MINERAIS</xNome>\r\n<enderDest>\r\n<xLgr>AV DAS FONTES</xLgr>\r\n<nro>1777</nro>\r\n<xCpl>1001 ANDAR</xCpl>\r\n<xBairro>PARQUE</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Sao Paulo</xMun>\r\n<UF>SP</UF>\r\n<CEP>00000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>BRASIL</xPais>\r\n<fone>3900000000</fone>\r\n</enderDest>\r\n<IE> </IE>\r\n</dest>\r\n<retirada>\r\n<CNPJ>000000000004</CNPJ>\r\n<xLgr>AV PAULISTA</xLgr>\r\n<nro>12345</nro>\r\n<xCpl>TERREO</xCpl>\r\n<xBairro>CERQUEIRA CESAR</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</retirada>\r\n<entrega>\r\n<CNPJ>00000000299000194</CNPJ>\r\n<xLgr>AV FARIA LIMA</xLgr>\r\n<nro>154400</nro>\r\n<xCpl>156 ANDAR</xCpl>\r\n<xBairro>PINHEIROS</xBairro>\r\n<cMun>0000308</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</entrega>\r\n<det nItem="1">\r\n<prod>\r\n<cProd>00001</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>dz</uCom>\r\n<qCom>1000000.0000</qCom>\r\n<vUnCom>1</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>12000000.0000</qTrib>\r\n<vUnTrib>1</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<det nItem="2">\r\n<prod>\r\n<cProd>00002</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>pack</uCom>\r\n<qCom>5000000.0000</qCom>\r\n<vUnCom>2</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>3000000.0000</qTrib>\r\n<vUnTrib>0.3333</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<total>\r\n<ICMSTot>\r\n<vBC>20000000.00</vBC>\r\n<vICMS>18.00</vICMS>\r\n<vBCST>0</vBCST>\r\n<vST>0</vST>\r\n<vProd>20000000.00</vProd>\r\n<vFrete>0</vFrete>\r\n<vSeg>0</vSeg>\r\n<vDesc>0</vDesc>\r\n<vII>0</vII>\r\n<vIPI>0</vIPI>\r\n<vPIS>130000.00</vPIS>\r\n<vCOFINS>400000.00</vCOFINS>\r\n<vOutro>0</vOutro>\r\n<vNF>20000000.00</vNF>\r\n</ICMSTot>\r\n</total>\r\n<transp>\r\n<modFrete>0</modFrete>\r\n<transporta>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>Distribuidora de Bebidas Fazenda de SP Ltda.</xNome>\r\n<IE>00000000999119</IE>\r\n<xEnder>Rua Central 100 - Fundos - Distrito Industrial</xEnder>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</transporta>\r\n<veicTransp>\r\n<placa>BXI1717</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</veicTransp>\r\n<reboque>\r\n<placa>UUU0000</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</reboque>\r\n<vol>\r\n<qVol>10000</qVol>\r\n<esp>CAIXA</esp>\r\n<marca>LINDOYA</marca>\r\n<nVol>500</nVol>\r\n<pesoL>1000000000.000</pesoL>\r\n<pesoB>1200000000.000</pesoB>\r\n<lacres>\r\n<nLacre>XYZ10231486</nLacre>\r\n</lacres>\r\n</vol>\r\n</transp>\r\n<infAdic>\r\n<infAdFisco>Nota Fiscal de exemplo NF-eletronica.com</infAdFisco>\r\n</infAdic>\r\n</infNFe>\r\n<Signature>\r\n<SignedInfo>\r\n<CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-0321120010315"/>\r\n<SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/>\r\n<Reference URI="#NFe3508059999977777777705500100000000000000000">\r\n<Transforms>\r\n<Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>\r\n<Transform Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-66666615"/>\r\n</Transforms>\r\n<DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/>\r\n<DigestValue>xFzhgdgnhjSD1e9uqe04lnoHT4ZzLSY=</DigestValue>\r\n</Reference>\r\n</SignedInfo>\r\n<SignatureValue>\r\nIz5Z3PLQbzZt9jnBtr6xsmHZMOu/3plXG9xxfFjRCQYGnD1rjlhzBGrqt026Ca2VHHM/bHNepi6FuFkAi595GScKVuHREUotzifE2OIjgavvTOrMwbXG7+0LYgkwPFiPCao2S33UpZe7MneaxcmKQGKQZw1fP8fsWmaQ4cczZT8=\r\n</SignatureValue>\r\n<KeyInfo>\r\n<X509Data>\r\n<X509Certificate>\r\nMIIEuzCCA6OgAwIBAgIDMTMxMA0GasfFSDAGQUAMIGSMQswCQYDVQQGEwJCUjELMAkGA1UECBMCUlMxFTATBgNVBAcTDFBvcnRvIEFsZWdyZTEdMBsGA1UEChMUVGVzdGUgUHJvamV0byBORmUgUlMxHTAbBgNVBAsTFFRlc3RlIFByb2pldG8gTkZlIFJTMSEwHwYDVQQDExhORmUgLSBBQyBJbnRlcm1lZGlhcmlhIDEwHhcNMDgwNDI4MDkwMTAyWhcNMDkwNDMwMjM1OTU5WjCBnjELMAkGA1UECBMCUlMxHTAfvw4567DRhg76FByb2pldG8gTkZlIFJTMR0wGwYDVQQKExRUZXN0ZSBQcm9qZXRvIE5GZSBSUzEVMBMGA1UEBxMMUE9SVE8gQUxFR1JFMQswCQYDVQQGEwJCUjEtMCsGA1UEAxMkTkZlIC0gQXNzb2NpYWNhbyBORi1lOjk5OTk5MDkwOTEwMjcwMIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDDh6RRv0bj4RYX+tDQrZRb5opa77LBVVs+6LphIfSF3TSWPfnKh0+xLlBFdmnB5YGgbbW9Uon6pZQTfaC8jZhRhI5eFRRofY/Ugoeo0NGt6PcIQNZQd6lLQ/ASd1qWwjqJoEa7udriKjy3h351Mf1bng1VxS1urqC3Dn39ZWIEwQIDAQABo4IBjjCCAYowIgYDVR0jAQEABBgwFoAUPT5TqhNWAm+ZpcVsvB7malDBjEQwDwYDVR0TAQH/BAUwAwEBADAPBgNVHQ8BAf8EBQMDAOAAMAwGA1UdIAEBAAQCMAAwgbwGA1UdEQEBAASBsTCBrqA4BgVgTAEDBKAvBC0wNzA4MTk1MTE1MTk0NTMxMDg3MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDCgHQYFYEwBAwKgFAQSRmVybmFuZG8gQ2FudG8gQWx0oBkGBWBMAQMDoBAEDjk5OTk5MDkwOTEwMjcwoBcGBWBMAQMHoA4EDDAwMDAwMDAwMDAwMIEfZmVybmFuZG8tYWx0QHByb2NlcmdzLnJzLmdvdi5icjAgBgNVHSUBAf8EFjAUBggrBgEFBQcDAgYIKwYBBQUHAwQwUwYDVR0fAQEABEkwRzBFoEOgQYY/aHR0cDovL25mZWNlcnRpZmljYWRvLnNlZmF6LnJzLmdvdi5ici9MQ1IvQUNJbnRlcm1lZGlhcmlhMzguY3JsMA0GCSqGSIb3DQEBBQUAA4IBAQCNPpaZ3Byu3/70nObXE8NiM53j1ddIFXsb+v2ghCVd4ffExv3hYc+/a3lfgV8H/WfQsdSCTzS2cHrd4Aasr/eXfclVDmf2hcWz+R7iysOHuT6B6r+DvV3JcMdJJCDdynR5REa+zViMnVZo1G3KuceQ7/y5X3WFNVq4kwHvonJ9oExsWyw8rTwUK5bsjz0A2yEwXkmkJIngnF41sP31+9jCImiqkXcmsesFhxzX7iurAQAQCZOm7iwMWxQKcAjXCZrgSZWRQy6mU224sX3HTArHahmLJ9Iw+WYAua5qBJsiN6PC7v5tfhdsgGD46DHMnOecxvkkPolDUyBa7d7xwgm\r\n</X509Certificate>\r\n</X509Data>\r\n</KeyInfo>\r\n</Signature>\r\n</NFe>',
          )
          .meta({
            description:
              'XML text of the invoice, not the URL. This field is very important for external marketplace integrations such as Mercado Libre.',
          })
          .exactOptional(),
        invoiceKey: z.string().nullable().meta({ description: '' }).exactOptional(),
        invoiceNumber: z
          .string()
          .nullable()
          .meta({ description: 'Number that identifies the invoice.' }),
        invoiceUrl: z
          .string()
          .nullable()
          .meta({
            description:
              'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
          })
          .exactOptional(),
        invoiceValue: z
          .string()
          .default('2499')
          .meta({
            description:
              'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
          }),
        issuanceDate: z
          .string()
          .meta({
            description: 'Issuance date of the invoice. You must add date and time in this field.',
            examples: ['2019-01-31T18:25:43-05:00'],
          }),
        items: z
          .array(Item1Schema)
          .meta({ description: 'Array containing the SKUs that are being invoiced.' }),
        trackingNumber: z
          .string()
          .nullable()
          .meta({
            description:
              'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
          })
          .exactOptional(),
        trackingUrl: z
          .string()
          .nullable()
          .meta({
            description:
              'The URL used to track the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of invoice. There are two possible values: **Output** and **Input**. The Output type should be used when the invoice you are sending is a selling invoice. The Input type should be used when you send a return invoice.',
          }),
      }),
    )
    .output(
      z
        .object({
          date: z
            .string()
            .meta({ description: 'Date and time when the notification was received.' })
            .exactOptional(),
          orderId: z
            .string()
            .meta({ description: 'Identification of the order in the seller.' })
            .exactOptional(),
          receipt: z
            .string()
            .meta({ description: 'Protocol code generated by the update. It may be `null`.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              date: '2014-02-07T15:22:56.7612218-02:00',
              orderId: '123543123',
              receipt: '38e0e47da2934847b489216d208cfd91',
            },
          ],
        }),
    ),
  patchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumber: oc
    .route({
      method: 'PATCH',
      path: '/api/oms/pvt/orders/{orderId}/invoice/{invoiceNumber}',
      tags: ['Invoice'],
      summary: "Update order's partial invoice (send tracking number)",
      description:
        'Update a given order, adding its tracking number to its [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe).\n\r\n\rAfter using this call to add a tracking number to an order, you can use the [Update order tracking status](https://developers.vtex.com/vtex-rest-api/reference/tracking#updatetrackingstatus) API request to add tracking events.\n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).',
    })
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        invoiceNumber: z.string().meta({ examples: ['000030711'] }),
        courier: z
          .string()
          .nullable()
          .meta({ description: 'The name of the carrier responsible for delivering the order.' }),
        dispatchedDate: z
          .string()
          .nullable()
          .meta({
            description:
              'Date when the package was dispatched. For example, 2023-01-08T13:16:13.4617653+00:00.',
          }),
        trackingNumber: z
          .string()
          .meta({ description: 'The number code that identifies the order tracking.' }),
        trackingUrl: z.string().nullable().meta({ description: 'Package tracking URL.' }),
      }),
    )
    .output(UpdatepartialinvoiceSendTrackingNumberSchema),
  putApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTracking: oc
    .route({
      method: 'PUT',
      path: '/api/oms/pvt/orders/{orderId}/invoice/{invoiceNumber}/tracking',
      tags: ['Tracking'],
      summary: 'Update order tracking status',
      description:
        "This endpoint sends a tracking event to an order that already has a tracking number registered to its invoice.\n\r\n\rThis request is not meant to send tracking number and URL to the invoice. If you wish to send tracking number and URL to an order, use the [Update order's partial invoice API request](https://developers.vtex.com/docs/api-reference/orders-api#patch-/api/oms/pvt/orders/-orderId-/invoice/-invoiceNumber-). You can also learn more about [Partial invoice](https://help.vtex.com/en/tracks/partial-invoices--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenarios. \n\r\n\r> The `Notify invoice` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc).",
    })
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        invoiceNumber: z.string().meta({ examples: ['000030711'] }),
        deliveredDate: z
          .string()
          .nullable()
          .default('2022-10-01 21:15')
          .meta({
            description:
              'Date and time of when the package was delivered. Note that it is different from the tracking date parameter. The `deliveredDate` format is `yyyy-mm-dd hh:mm`.',
          }),
        events: z.array(EventSchema).meta({ description: '' }),
        isDelivered: z.boolean(),
      }),
    ),
  getApiOmsPvtOrdersOrderIdPaymentTransaction: oc
    .route({
      method: 'GET',
      path: '/api/oms/pvt/orders/{orderId}/payment-transaction',
      tags: ['Payment'],
      summary: 'Retrieve payment transaction',
      description:
        "Retrieves transaction details by order ID. All events in the transaction will be registered in this call's response body. \n\nIn scenarios of [order changes](https://developers.vtex.com/vtex-rest-api/reference/registerchange), it is possible to insert a [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe). The total value of the order will be updated after the insertion of the invoice, even when there is a [Partial invoice](https://help.vtex.com/en/tracks/pedidos--2xkTisx4SXOWXQel8Jg8sa/q9GPspTb9cHlMeAZfdEUe) scenario. The updated value is settled by VTEX's Payment Gateway. The reimbursement for the shopper is automatic.",
    })
    .input(z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) }))
    .output(GetPaymenttransactionSchema),
  postApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotification: oc
    .route({
      method: 'POST',
      path: '/api/oms/pvt/orders/{orderId}/payments/{paymentId}/payment-notification',
      tags: ['Payment'],
      summary: 'Send payment notification',
      description:
        'Send a payment notification of a given order, by order ID.\n\r\n\r> The `Notify payment` resource is needed to use this API request. This is included in `OMS - Full access` and `IntegrationProfile - Fulfillment Oms`, among other default roles available in the Admin. Learn more about the [License manager roles and resources](https://help.vtex.com/en/tutorial/roles--7HKK5Uau2H6wxE1rH5oRbc#).',
    })
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        paymentId: z.string().meta({ examples: ['F5C1A4E20D3B4E07B7E871F5B5BC9F91'] }),
      }),
    ),
  postApiOmsPvtOrdersOrderIdStartHandling: oc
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
    .input(z.object({ orderId: z.string().meta({ examples: ['1172452900788-01'] }) })),
  getApiOmsUserOrders: oc
    .route({
      method: 'GET',
      path: '/api/oms/user/orders',
      tags: ['User orders'],
      summary: "Retrieve user's orders",
      description:
        'Lists all orders from a given client, filtering by their email. \r\n\r\n> Note that these requests are meant to be made by **Call center operator** profiles. Otherwise, they will return only orders from the same email making the request.',
    })
    .input(
      z.object({
        clientEmail: z.string().meta({ examples: ['customer@mail.com'] }),
        page: z.string().meta({ examples: ['15'] }),
        per_page: z.string().meta({ examples: ['15'] }),
      }),
    )
    .output(UserorderslistSchema),
  getApiOmsUserOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/api/oms/user/orders/{orderId}',
      tags: ['User orders'],
      summary: 'Retrieve user order details',
      description:
        "Lists all details from a user's order, through client's perspective. \r\n\r\n> Note that these requests are meant to be made by **Call center operator** profiles. Otherwise, they will return only orders from the same email making the request.",
    })
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['1172452900788-01'] }),
        clientEmail: z.string().meta({ examples: ['customer@mail.com'] }),
      }),
    )
    .output(UserorderdetailsSchema),
  postApiOrdersExpressionsJsonata: oc
    .route({
      method: 'POST',
      path: '/api/orders/expressions/jsonata',
      tags: ['Feed v3'],
      summary: 'Test JSONata expression',
      description:
        "This endpoint allows you to test a JSON document with a JSONata expression, returning `true` if the document meets the criteria posed in the expression, or `false` if it does not.\n\r\n\rSince JSONata expressions can be used to filter order updates in the [Orders API feed and hook](https://developers.vtex.com/docs/guides/orders-feed), this endpoint can be used to test an expression's results before configuring the [feed or hook](https://developers.vtex.com/docs/guides/orders-feed).\n\r\n\rLearn more about how to use JSONata expressions, in the [JSONata documentation](https://docs.jsonata.org/overview.html).",
    })
    .input(TestJSONataExpressionSchema),
  getApiOrdersFeed: oc
    .route({
      method: 'GET',
      path: '/api/orders/feed',
      tags: ['Feed v3'],
      summary: 'Retrieve feed items',
      description:
        'Retrieve items from [feed](https://developers.vtex.com/docs/guides/orders-feed) queue. \n\r\nThe event will be removed if the message `send retry` is equal to, or greater than the maximum retention period.\r\n\r\n> This API will return `404 Not Found` if there is no [Feed Configuration](https://developers.vtex.com/docs/guides/orders-feed) available for the given X-VTEX-API-AppKey.',
    })
    .input(z.object({ maxlot: z.string().default('{{maxLot}}') }))
    .output(z.array(GetfeedorderstatusSchema)),
  postApiOrdersFeed: oc
    .route({
      method: 'POST',
      path: '/api/orders/feed',
      tags: ['Feed v3'],
      summary: 'Commit feed items',
      description:
        'Commit items in the [feed](https://developers.vtex.com/docs/guides/orders-feed) queue.',
    })
    .input(CommititemfeedorderstatusRequestSchema),
  getApiOrdersFeedConfig: oc
    .route({
      method: 'GET',
      path: '/api/orders/feed/config',
      tags: ['Feed v3'],
      summary: 'Get feed configuration',
      description:
        "The Orders Feed v3 is the best way to create order integrations. Below you can find details on the configuration API specification, and to know more see our [Feed v3 guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed) and our [order integration guide](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration).\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
    })
    .output(
      z
        .object({
          approximateAgeOfOldestMessageInSeconds: z
            .number()
            .meta({
              description: 'Aproximate age of the oldest message in the feed, measured in seconds.',
            })
            .exactOptional(),
          filter: z
            .object({
              disableSingleFire: z
                .boolean()
                .meta({
                  description:
                    'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
                })
                .exactOptional(),
              expression: z
                .string()
                .meta({
                  description:
                    'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is `FromOrders`.',
                })
                .exactOptional(),
              status: z
                .array(z.string().meta({ description: 'Order status to be filtered in the feed.' }))
                .meta({
                  description:
                    'List of order statuses that should be included in the feed. This should only be used in case `type` is `FromWorkflow`.',
                })
                .exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    'Determines what orders appear in the feed and how they are filtered. If a feed has the `FromWorkflow` type configuration, it will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field. A feed with the `FromOrders` type configuration gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions set in the `expression` field.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Information on how orders are filtered to show on the feed.' })
            .exactOptional(),
          quantity: z
            .int()
            .meta({
              description:
                'Current number of messages in the feed, including messages that may not be visible due to time out after retrieval.',
            })
            .exactOptional(),
          queue: z
            .object({
              MessageRetentionPeriodInSeconds: z
                .int()
                .meta({
                  description:
                    'Maximum life span of an order update after it gets to the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
                })
                .exactOptional(),
              visibilityTimeoutInSeconds: z
                .int()
                .meta({
                  description:
                    'Period of time for which an item is not visible in the feed after it has been retrieved with the Get feed items request. Measured in seconds.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Information that define the functioning of the queue.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              filter: {
                disableSingleFire: false,
                expression: 'status = "payment-pending"',
                type: 'FromOrders',
              },
              queue: { messageRetentionPeriodInSeconds: 345600, visibilityTimeoutInSeconds: 240 },
            },
          ],
        }),
    ),
  postApiOrdersFeedConfig: oc
    .route({
      method: 'POST',
      path: '/api/orders/feed/config',
      tags: ['Feed v3'],
      summary: 'Create or update feed configuration',
      description:
        'The Orders Feed v3 is the best way to create order integrations. Below you can find details on the configuration API specification, and to know more see our [Feed v3 guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed) and our [order integration guide](https://developers.vtex.com/vtex-rest-api/docs/erp-integration-set-up-order-integration)\n\r\n\rThere are two types of filtering that can be used. The `FromWorkflow` type filters orders by status, whereas the `FromOrders` type uses JSONata expressions to filter orders according to any property in the orders JSON document. This enables stores to filter delivered orders and orders in which products have been added or removed, for example. To learn more, access the [JSONata documentation](https://docs.jsonata.org/overview.html) and test filtering JSONata expressions with our [Test JSONata expression](https://developers.vtex.com/docs/api-reference/orders-api#post-/api/orders/expressions/jsonata) endpoint.',
      successDescription: 'Success',
    })
    .input(FeedConfigurationRequestSchema),
  deleteApiOrdersFeedConfig: oc.route({
    method: 'DELETE',
    path: '/api/orders/feed/config',
    tags: ['Feed v3'],
    summary: 'Delete feed configuration',
    description:
      'Deletes the configuration set up in [Feed v3](https://developers.vtex.com/docs/guides/orders-feed).',
  }),
  getApiOrdersHookConfig: oc
    .route({
      method: 'GET',
      path: '/api/orders/hook/config',
      tags: ['Order hook'],
      summary: 'Get hook configuration',
      description:
        "Retrieves a given hook's configuration details. Learn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook). \r\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Orders onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/orders-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Orders and is organized by focusing on the developer's journey.\r\n\r\n",
    })
    .input(
      z.object({
        clientEmail: z
          .string()
          .meta({ examples: ['customer@mail.com'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        per_page: z
          .string()
          .meta({ examples: ['15'] })
          .exactOptional(),
      }),
    ),
  postApiOrdersHookConfig: oc
    .route({
      method: 'POST',
      path: '/api/orders/hook/config',
      tags: ['Order hook'],
      summary: 'Create or update hook configuration',
      description:
        'Configures filtering rules applied to orders hook. Learn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook).\n\r\n\rThere are two types of filtering that can be used: \n\r\n\r - `FromWorkflow`: filters orders by status.\n\r\n\r - `FromOrders`: uses JSONata expressions to filter orders according to any property in the orders JSON document.\n\r\n\r This enables stores to filter delivered orders and orders in which products have been added or removed, for example.\n\r\n\rTo learn more, access the [JSONata documentation](https://docs.jsonata.org/overview.html) and test filtering JSONata expressions with our [expressions API](https://developers.vtex.com/docs/api-reference/orders-api#post-/api/orders/expressions/jsonata).',
    })
    .input(HookConfigurationRequestSchema)
    .output(HookConfigurationSchema),
  deleteApiOrdersHookConfig: oc.route({
    method: 'DELETE',
    path: '/api/orders/hook/config',
    tags: ['Order hook'],
    summary: 'Delete hook configuration',
    description:
      'Deletes a given hook configuration.\n\r\n\rLearn more with the [orders hook guide](https://developers.vtex.com/vtex-rest-api/docs/orders-feed#hook).',
    successDescription: 'Success',
  }),
}
