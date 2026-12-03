import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        waitingTime: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
          ),
        ),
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
    .input(v.object({ maxLot: v.optional(v.string(), '{{maxLot}}') })),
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
      v.object({
        orderBy: v.optional(v.optional(v.string(), 'v502556llux-01,asc')),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '15',
            ),
            v.metadata({ default: 15 }),
          ),
        ),
        f_creationDate: v.optional(
          v.string(),
          'creationDate:[2016-01-01T02:00:00.000Z TO 2021-01-01T01:59:59.999Z]',
        ),
        f_hasInputInvoice: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        q: v.optional(
          v.optional(
            v.string(),
            '- OrderID: v212333lux-02 \r\n- Client email: taylor@email.com \r\n- Client document: 21133355524 \r\n- Client name: Taylor',
          ),
        ),
        utc: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '-2000',
            ),
            v.metadata({ default: -2000 }),
          ),
        ),
        f_shippingEstimate: v.optional(v.optional(v.string(), '0.days')),
        f_invoicedDate: v.optional(
          v.optional(
            v.string(),
            'invoicedDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]',
          ),
        ),
        f_authorizedDate: v.optional(
          v.optional(
            v.string(),
            'creationDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]',
          ),
        ),
        f_UtmSource: v.optional(v.optional(v.string(), 'christmas_campaign')),
        f_sellerNames: v.optional(v.optional(v.string(), 'SellerName')),
        f_callCenterOperatorName: v.optional(v.optional(v.string(), 'Operator%20Name')),
        f_salesChannel: v.optional(v.optional(v.string(), 'Main')),
        salesChannelId: v.optional(v.optional(v.string(), '1')),
        f_affiliateId: v.optional(v.optional(v.string(), 'WLM')),
        f_status: v.optional(v.optional(v.string(), 'ready-for-handling')),
        incompleteOrders: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        f_paymentNames: v.optional(v.optional(v.string(), 'Visa')),
        f_RnB: v.optional(v.optional(v.string(), 'Free+Shipping')),
        searchField: v.optional(
          v.optional(
            v.string(),
            "\r\n- SKU ID: `25` \r\n- Gift List ID: `11223` \r\n- Transaction ID (TID): `54546300238810034995829230012` \r\n- PCI Connector's Transaction ID (TID): `7032909234899834298423209` \r\n- Payment ID (PID): `2` \r\n- Connector's NSU: `2437281`",
          ),
        ),
        f_isInstore: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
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
    .input(
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01 or seq501456'] })),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            affiliateId: v.pipe(
              v.string(),
              v.description(
                'Three letter code identifying the marketplace where the order was placed.',
              ),
            ),
            allowCancellation: v.pipe(
              v.boolean(),
              v.description('Indicates whether cancelation is allowed for the order.'),
            ),
            allowEdition: v.pipe(
              v.boolean(),
              v.description('Indicates whether edition is allowed for the order.'),
            ),
            approvedBy: v.pipe(
              v.nullable(v.string()),
              v.description('User that approved the order, in case of manual approval.'),
            ),
            authorizedDate: v.pipe(
              v.string(),
              v.description('Date in which the order was authorized in UTC.'),
            ),
            callCenterOperatorData: v.nullable(v.string()),
            cancelReason: v.pipe(v.nullable(v.string()), v.description('Reason for cancelation.')),
            cancelledBy: v.pipe(
              v.nullable(v.string()),
              v.description('User that canceled the order.'),
            ),
            changesAttachment: ChangesAttachmentSchema,
            clientProfileData: ClientProfileDataSchema,
            commercialConditionData: v.nullable(v.string()),
            creationDate: v.pipe(v.nullable(v.string()), v.description('Creation date.')),
            customData: v.nullable(v.string()),
            emailTracked: v.pipe(v.string(), v.description('Email tracked.')),
            followUpEmail: v.string(),
            giftRegistryData: v.nullable(v.string()),
            hostname: v.string(),
            invoiceData: v.pipe(
              v.nullable(v.object({})),
              v.description("Information pertinent to the order's invoice."),
            ),
            invoicedDate: v.pipe(
              v.nullable(v.string()),
              v.description('Date in which the order was invoiced in UTC.'),
            ),
            isCheckedIn: v.pipe(
              v.boolean(),
              v.description('Indicates whether client is checked in.'),
            ),
            isCompleted: v.boolean(),
            items: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    additionalInfo: v.pipe(
                      v.partial(
                        v.object({
                          brandId: v.pipe(v.string(), v.description('Brand ID.')),
                          brandName: v.pipe(v.string(), v.description('Brand name.')),
                          dimension: v.pipe(
                            v.partial(
                              v.object({
                                cubicweight: v.pipe(
                                  v.number(),
                                  v.description("The item's cubic weight."),
                                ),
                                height: v.pipe(v.number(), v.description("The item's height.")),
                                length: v.pipe(v.number(), v.description("The item's length.")),
                                weight: v.pipe(v.number(), v.description("The item's weight.")),
                                width: v.pipe(v.number(), v.description("The item's width.")),
                              }),
                            ),
                            v.description('Dimension of the item.'),
                          ),
                          offeringInfo: v.pipe(
                            v.nullable(v.string()),
                            v.description('Offering information.'),
                          ),
                          offeringType: v.pipe(
                            v.nullable(v.string()),
                            v.description('Offering type.'),
                          ),
                          offeringTypeId: v.pipe(
                            v.nullable(v.string()),
                            v.description('Offering type ID.'),
                          ),
                        }),
                      ),
                      v.description('Additional information.'),
                    ),
                    attachments: v.pipe(
                      v.array(v.string()),
                      v.description('Array containing information on attachments.'),
                    ),
                    availability: v.pipe(v.string(), v.description('Availability')),
                    bundleItems: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Service identifier.'),
                            ),
                            name: v.pipe(v.string(), v.description('Name.')),
                            price: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Price in cents.'),
                            ),
                            type: v.pipe(v.string(), v.description('Type')),
                          }),
                        ),
                      ),
                      v.description(
                        'Information on services sold along with the SKU. Example: a gift package.',
                      ),
                    ),
                    detailUrl: v.pipe(v.string(), v.description('Detail URL.')),
                    ean: v.pipe(v.nullable(v.string()), v.description('European Article Number.')),
                    id: v.pipe(v.string(), v.description('ID.')),
                    imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                    isGift: v.pipe(
                      v.nullable(v.boolean()),
                      v.description('Indicates whether item is a gift.'),
                    ),
                    listPrice: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('List price in cents.'),
                    ),
                    manualPrice: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Manual price in cents.'),
                    ),
                    manualPriceAppliedBy: v.pipe(
                      v.string(),
                      v.description('User that applied the manual price, if that is the case.'),
                    ),
                    manufacturerCode: v.pipe(v.string(), v.description('Manufacturer code.')),
                    measurementUnit: v.pipe(v.string(), v.description('Measurement unit')),
                    modalType: v.pipe(v.string(), v.description('Modal type.')),
                    name: v.pipe(v.string(), v.description('Name.')),
                    parentAssemblyBinding: v.pipe(
                      v.nullable(v.string()),
                      v.description('Parent assembly binding.'),
                    ),
                    parentItemIndex: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Parent item index.'),
                    ),
                    preSaleDate: v.pipe(v.nullable(v.string()), v.description('Presale date.')),
                    price: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Price in cents.'),
                    ),
                    priceDefinition: v.pipe(
                      v.partial(
                        v.object({
                          calculatedSellingPrice: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Calculated selling price in cents.'),
                          ),
                          sellingPrices: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  quantity: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Quantity.'),
                                  ),
                                  value: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Value in cents.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Selling prices.'),
                          ),
                          total: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Total in cents.'),
                          ),
                        }),
                      ),
                      v.description('Price information.'),
                    ),
                    priceTags: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            identifier: v.pipe(v.string(), v.description('Price tag identifier.')),
                            isPercentual: v.pipe(
                              v.boolean(),
                              v.description(
                                'Indicates whether price tag value is applied through a percentage.',
                              ),
                            ),
                            name: v.pipe(v.string(), v.description('Name.')),
                            rawValue: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Raw value.'),
                            ),
                            value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Value.')),
                          }),
                        ),
                      ),
                      v.description(
                        'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                      ),
                    ),
                    priceValidUntil: v.pipe(
                      v.nullable(v.string()),
                      v.description('Price expiration date and time.'),
                    ),
                    productCategories: v.pipe(
                      v.partial(
                        v.object({
                          '{ID}': v.pipe(
                            v.string(),
                            v.description(
                              'Product category corresponding to the ID in the field key.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Object, where each field is an ID from `productCategoryIds.'),
                    ),
                    productCategoryIds: v.pipe(v.string(), v.description('Product category IDs.')),
                    productId: v.pipe(v.string(), v.description('Product ID.')),
                    productRefId: v.pipe(v.string(), v.description('Product Ref ID.')),
                    quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('Quantity.')),
                    refId: v.pipe(v.string(), v.description('Ref ID.')),
                    rewardValue: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Reward value in cents.'),
                    ),
                    seller: v.pipe(v.string(), v.description('Seller.')),
                    sellerChain: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Seller.'))),
                      v.description(
                        'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                      ),
                    ),
                    sellingPrice: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                      ),
                    ),
                    skuName: v.pipe(v.string(), v.description('SKU name.')),
                    tax: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Tax value in cents.'),
                    ),
                    uniqueId: v.pipe(v.string(), v.description("Order's item unique ID.")),
                    unitMultiplier: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Unit multiplier'),
                    ),
                  }),
                ),
              ),
              v.description('Information on each item in the order.'),
            ),
            lastChange: v.pipe(v.nullable(v.string()), v.description('Date of last change.')),
            lastMessage: v.nullable(v.string()),
            marketingData: v.nullable(v.string()),
            marketplace: MarketplaceSchema,
            marketplaceItems: v.pipe(v.array(v.string()), v.description('Marketplace items.')),
            marketplaceOrderId: v.pipe(
              v.nullable(v.string()),
              v.description('ID of the order in the marketplace.'),
            ),
            marketplaceServicesEndpoint: v.pipe(
              v.nullable(v.string()),
              v.description('Marketplace endpoint for post purchase communication.'),
            ),
            merchantName: v.pipe(v.nullable(v.string()), v.description('Merchant name.')),
            openTextField: v.nullable(v.string()),
            orderFormId: v.string(),
            orderGroup: v.pipe(v.nullable(v.string()), v.description('Order group.')),
            orderId: v.pipe(v.string(), v.description('Order ID.')),
            origin: v.pipe(v.nullable(v.string()), v.description('Origin.')),
            packageAttachment: v.pipe(
              v.partial(
                v.object({
                  packages: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          cfop: v.pipe(v.string(), v.description('Fiscal operation code.')),
                          courier: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the carrier responsible for delivering the order.',
                            ),
                          ),
                          courierStatus: v.pipe(v.string(), v.description('Courier status.')),
                          embeddedInvoice: v.pipe(
                            v.string(),
                            v.description('Embedded voice in XML.'),
                          ),
                          invoiceKey: v.pipe(v.string(), v.description('Invoice key.')),
                          invoiceNumber: v.pipe(
                            v.string(),
                            v.description('Number that identifies the invoice.'),
                          ),
                          invoiceUrl: v.pipe(v.nullable(v.string()), v.description('Invoice URL.')),
                          invoiceValue: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Invoice value in cents.'),
                          ),
                          issuanceDate: v.pipe(v.string(), v.description('Issuance date.')),
                          items: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  description: v.pipe(v.string(), v.description('Description.')),
                                  itemIndex: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Item index in reference to the position of the item in the `items` array.',
                                    ),
                                  ),
                                  price: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Price in cents.'),
                                  ),
                                  quantity: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Quantity.'),
                                  ),
                                  unitMultiplier: v.pipe(
                                    v.number(),
                                    v.description('Unit multiplier.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Information on each item in the package.'),
                          ),
                          restitutions: v.pipe(
                            v.partial(
                              v.object({
                                refund: v.pipe(
                                  v.partial(
                                    v.object({
                                      items: v.pipe(
                                        v.array(
                                          v.partial(
                                            v.object({
                                              itemIndex: v.pipe(
                                                v.string(),
                                                v.description(
                                                  'Item index corresponding to the position of the item in the main `items` array.',
                                                ),
                                              ),
                                              quantity: v.pipe(
                                                v.pipe(v.number(), v.integer()),
                                                v.description('Quantity.'),
                                              ),
                                            }),
                                          ),
                                        ),
                                        v.description('Information on items.'),
                                      ),
                                    }),
                                  ),
                                  v.description('Information on refunds.'),
                                ),
                              }),
                            ),
                            v.description(
                              'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
                            ),
                          ),
                          trackingNumber: v.pipe(
                            v.string(),
                            v.description(
                              'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
                            ),
                          ),
                          trackingUrl: v.pipe(v.string(), v.description('Tracking URL.')),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'Invoice type `Output` for sales and `Input` for returns.',
                            ),
                          ),
                          volumes: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Quantity of packages involved in the order.'),
                          ),
                        }),
                      ),
                    ),
                    v.description('Information on each package.'),
                  ),
                }),
              ),
              v.description('Package attachment.'),
              v.metadata({ examples: [{ packages: [] }] }),
            ),
            paymentData: PaymentDataSchema,
            ratesAndBenefitsData: RatesAndBenefitsDataSchema,
            roundingError: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            salesChannel: v.pipe(v.nullable(v.string()), v.description('Sales channel.')),
            sellerOrderId: v.pipe(v.nullable(v.string()), v.description('Seller order ID.')),
            sellers: v.pipe(v.array(SellerSchema), v.description('')),
            sequence: v.pipe(v.nullable(v.string()), v.description('Sequence number.')),
            shippingData: ShippingDataSchema,
            status: v.pipe(v.string(), v.description('Status in the order workflow.')),
            statusDescription: v.pipe(
              v.string(),
              v.description(
                '`Deprecated`. Status description which is displayed on the Admin panel.',
              ),
            ),
            storePreferencesData: StorePreferencesDataSchema,
            totals: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description("Order's total ID.")),
                    name: v.pipe(v.string(), v.description("Order's total name.")),
                    value: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description("Order's total value."),
                    ),
                  }),
                ),
              ),
              v.description("Information on each of the order's totals."),
            ),
            value: v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('Value in cents.'),
            ),
          }),
        ),
        v.metadata({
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
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        reason: v.optional(
          v.pipe(
            v.optional(v.string(), 'Unexpected stock shortage'),
            v.description('Reason for cancelling the order.'),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            date: v.pipe(
              v.string(),
              v.description('Date and time when the notification was received.'),
            ),
            orderId: v.pipe(
              v.string(),
              v.description('Identification of the order in the seller.'),
            ),
            receipt: v.pipe(
              v.string(),
              v.description('Protocol code generated by the update. It may be `null`.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              date: '2014-02-07T15:22:56.7612218-02:00',
              orderId: '123543123',
              receipt: '38e0e47da2934847b489216d208cfd91',
            },
          ],
        }),
      ),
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
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        discountValue: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            100,
          ),
          v.description(
            'This field can be used to apply a discount to the total value of the order. Value in cents.',
          ),
        ),
        incrementValue: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            100,
          ),
          v.description(
            'This field can be used to increment the total value of the order. Value in cents.',
          ),
        ),
        itemsAdded: v.optional(
          v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.optional(v.string(), '0'), v.description('Product ID of the item.')),
                price: v.pipe(
                  v.optional(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    2499,
                  ),
                  v.description('Price of the item in cents.'),
                ),
                quantity: v.pipe(
                  v.optional(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    1,
                  ),
                  v.description('Amount of items to be added.'),
                ),
              }),
            ),
            v.description('List of items that should be added to the order.'),
          ),
        ),
        itemsRemoved: v.optional(
          v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.optional(v.string(), '0'), v.description('Product ID of the item.')),
                price: v.pipe(
                  v.optional(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    2499,
                  ),
                  v.description('Price of the item in cents.'),
                ),
                quantity: v.pipe(
                  v.optional(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    1,
                  ),
                  v.description('Amount of items to be removed.'),
                ),
              }),
            ),
            v.description('List of items that should be removed from the order.'),
          ),
        ),
        reason: v.pipe(
          v.optional(v.string(), 'Stock shortage'),
          v.description(
            'Reason for order change. This may be shown to the shopper in the UI or transactional emails.',
          ),
        ),
        requestId: v.pipe(
          v.optional(v.string(), 'change-request-0123'),
          v.description(
            'Request identification of the change. Only the first change made with each `requestId` will be effective on a given order. Use different IDs for different changes to the same order.',
          ),
        ),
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
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))),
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
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        message: v.string(),
        source: v.string(),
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
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        courier: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The name of the carrier responsible for delivering the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
            ),
          ),
        ),
        dispatchedDate: v.optional(
          v.pipe(
            v.optional(v.nullable(v.string()), '2019-02-08T13:16:13.4617653+00:00'),
            v.description('Order dispatch date. May be `null`.'),
          ),
        ),
        embeddedInvoice: v.optional(
          v.pipe(
            v.optional(
              v.nullable(v.string()),
              '<NFe>\r\n<infNFe Id="NFe34687999999090910270550010000000015180000000000" versao="1.10">\r\n<ide>\r\n<cUF>37</cUF>\r\n<cNF>000005177</cNF>\r\n<natOp>Venda a vista</natOp>\r\n<indPag>0</indPag>\r\n<mod>55</mod>\r\n<serie>1</serie>\r\n<nNF>1</nNF>\r\n<dEmi>2018-07-06</dEmi>\r\n<dSaiEnt>2018-07-06</dSaiEnt>\r\n<tpNF>0</tpNF>\r\n<cMunFG>79950308</cMunFG>\r\n<tpImp>1</tpImp>\r\n<tpEmis>1</tpEmis>\r\n<cDV>3</cDV>\r\n<tpAmb>2</tpAmb>\r\n<finNFe>1</finNFe>\r\n<procEmi>0</procEmi>\r\n<verProc>NF-eletronica.com</verProc>\r\n</ide>\r\n<emit>\r\n<CNPJ>99999090998760</CNPJ>\r\n<xNome>NF-e Associacao NF-e</xNome>\r\n<xFant>NF-e</xFant>\r\n<enderEmit>\r\n<xLgr>Rua Central</xLgr>\r\n<nro>100</nro>\r\n<xCpl>Fundos</xCpl>\r\n<xBairro>Distrito Industrial</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Município</xMun>\r\n<UF>SP</UF>\r\n<CEP>0000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>Brasil</xPais>\r\n<fone>1733021717</fone>\r\n</enderEmit>\r\n<IE>123456789012</IE>\r\n</emit>\r\n<dest>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>DISTRIBUIDORA DE AGUAS MINERAIS</xNome>\r\n<enderDest>\r\n<xLgr>AV DAS FONTES</xLgr>\r\n<nro>1777</nro>\r\n<xCpl>1001 ANDAR</xCpl>\r\n<xBairro>PARQUE</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Sao Paulo</xMun>\r\n<UF>SP</UF>\r\n<CEP>00000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>BRASIL</xPais>\r\n<fone>3900000000</fone>\r\n</enderDest>\r\n<IE> </IE>\r\n</dest>\r\n<retirada>\r\n<CNPJ>000000000004</CNPJ>\r\n<xLgr>AV PAULISTA</xLgr>\r\n<nro>12345</nro>\r\n<xCpl>TERREO</xCpl>\r\n<xBairro>CERQUEIRA CESAR</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</retirada>\r\n<entrega>\r\n<CNPJ>00000000299000194</CNPJ>\r\n<xLgr>AV FARIA LIMA</xLgr>\r\n<nro>154400</nro>\r\n<xCpl>156 ANDAR</xCpl>\r\n<xBairro>PINHEIROS</xBairro>\r\n<cMun>0000308</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</entrega>\r\n<det nItem="1">\r\n<prod>\r\n<cProd>00001</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>dz</uCom>\r\n<qCom>1000000.0000</qCom>\r\n<vUnCom>1</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>12000000.0000</qTrib>\r\n<vUnTrib>1</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<det nItem="2">\r\n<prod>\r\n<cProd>00002</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>pack</uCom>\r\n<qCom>5000000.0000</qCom>\r\n<vUnCom>2</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>3000000.0000</qTrib>\r\n<vUnTrib>0.3333</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<total>\r\n<ICMSTot>\r\n<vBC>20000000.00</vBC>\r\n<vICMS>18.00</vICMS>\r\n<vBCST>0</vBCST>\r\n<vST>0</vST>\r\n<vProd>20000000.00</vProd>\r\n<vFrete>0</vFrete>\r\n<vSeg>0</vSeg>\r\n<vDesc>0</vDesc>\r\n<vII>0</vII>\r\n<vIPI>0</vIPI>\r\n<vPIS>130000.00</vPIS>\r\n<vCOFINS>400000.00</vCOFINS>\r\n<vOutro>0</vOutro>\r\n<vNF>20000000.00</vNF>\r\n</ICMSTot>\r\n</total>\r\n<transp>\r\n<modFrete>0</modFrete>\r\n<transporta>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>Distribuidora de Bebidas Fazenda de SP Ltda.</xNome>\r\n<IE>00000000999119</IE>\r\n<xEnder>Rua Central 100 - Fundos - Distrito Industrial</xEnder>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</transporta>\r\n<veicTransp>\r\n<placa>BXI1717</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</veicTransp>\r\n<reboque>\r\n<placa>UUU0000</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</reboque>\r\n<vol>\r\n<qVol>10000</qVol>\r\n<esp>CAIXA</esp>\r\n<marca>LINDOYA</marca>\r\n<nVol>500</nVol>\r\n<pesoL>1000000000.000</pesoL>\r\n<pesoB>1200000000.000</pesoB>\r\n<lacres>\r\n<nLacre>XYZ10231486</nLacre>\r\n</lacres>\r\n</vol>\r\n</transp>\r\n<infAdic>\r\n<infAdFisco>Nota Fiscal de exemplo NF-eletronica.com</infAdFisco>\r\n</infAdic>\r\n</infNFe>\r\n<Signature>\r\n<SignedInfo>\r\n<CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-0321120010315"/>\r\n<SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/>\r\n<Reference URI="#NFe3508059999977777777705500100000000000000000">\r\n<Transforms>\r\n<Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>\r\n<Transform Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-66666615"/>\r\n</Transforms>\r\n<DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/>\r\n<DigestValue>xFzhgdgnhjSD1e9uqe04lnoHT4ZzLSY=</DigestValue>\r\n</Reference>\r\n</SignedInfo>\r\n<SignatureValue>\r\nIz5Z3PLQbzZt9jnBtr6xsmHZMOu/3plXG9xxfFjRCQYGnD1rjlhzBGrqt026Ca2VHHM/bHNepi6FuFkAi595GScKVuHREUotzifE2OIjgavvTOrMwbXG7+0LYgkwPFiPCao2S33UpZe7MneaxcmKQGKQZw1fP8fsWmaQ4cczZT8=\r\n</SignatureValue>\r\n<KeyInfo>\r\n<X509Data>\r\n<X509Certificate>\r\nMIIEuzCCA6OgAwIBAgIDMTMxMA0GasfFSDAGQUAMIGSMQswCQYDVQQGEwJCUjELMAkGA1UECBMCUlMxFTATBgNVBAcTDFBvcnRvIEFsZWdyZTEdMBsGA1UEChMUVGVzdGUgUHJvamV0byBORmUgUlMxHTAbBgNVBAsTFFRlc3RlIFByb2pldG8gTkZlIFJTMSEwHwYDVQQDExhORmUgLSBBQyBJbnRlcm1lZGlhcmlhIDEwHhcNMDgwNDI4MDkwMTAyWhcNMDkwNDMwMjM1OTU5WjCBnjELMAkGA1UECBMCUlMxHTAfvw4567DRhg76FByb2pldG8gTkZlIFJTMR0wGwYDVQQKExRUZXN0ZSBQcm9qZXRvIE5GZSBSUzEVMBMGA1UEBxMMUE9SVE8gQUxFR1JFMQswCQYDVQQGEwJCUjEtMCsGA1UEAxMkTkZlIC0gQXNzb2NpYWNhbyBORi1lOjk5OTk5MDkwOTEwMjcwMIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDDh6RRv0bj4RYX+tDQrZRb5opa77LBVVs+6LphIfSF3TSWPfnKh0+xLlBFdmnB5YGgbbW9Uon6pZQTfaC8jZhRhI5eFRRofY/Ugoeo0NGt6PcIQNZQd6lLQ/ASd1qWwjqJoEa7udriKjy3h351Mf1bng1VxS1urqC3Dn39ZWIEwQIDAQABo4IBjjCCAYowIgYDVR0jAQEABBgwFoAUPT5TqhNWAm+ZpcVsvB7malDBjEQwDwYDVR0TAQH/BAUwAwEBADAPBgNVHQ8BAf8EBQMDAOAAMAwGA1UdIAEBAAQCMAAwgbwGA1UdEQEBAASBsTCBrqA4BgVgTAEDBKAvBC0wNzA4MTk1MTE1MTk0NTMxMDg3MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDCgHQYFYEwBAwKgFAQSRmVybmFuZG8gQ2FudG8gQWx0oBkGBWBMAQMDoBAEDjk5OTk5MDkwOTEwMjcwoBcGBWBMAQMHoA4EDDAwMDAwMDAwMDAwMIEfZmVybmFuZG8tYWx0QHByb2NlcmdzLnJzLmdvdi5icjAgBgNVHSUBAf8EFjAUBggrBgEFBQcDAgYIKwYBBQUHAwQwUwYDVR0fAQEABEkwRzBFoEOgQYY/aHR0cDovL25mZWNlcnRpZmljYWRvLnNlZmF6LnJzLmdvdi5ici9MQ1IvQUNJbnRlcm1lZGlhcmlhMzguY3JsMA0GCSqGSIb3DQEBBQUAA4IBAQCNPpaZ3Byu3/70nObXE8NiM53j1ddIFXsb+v2ghCVd4ffExv3hYc+/a3lfgV8H/WfQsdSCTzS2cHrd4Aasr/eXfclVDmf2hcWz+R7iysOHuT6B6r+DvV3JcMdJJCDdynR5REa+zViMnVZo1G3KuceQ7/y5X3WFNVq4kwHvonJ9oExsWyw8rTwUK5bsjz0A2yEwXkmkJIngnF41sP31+9jCImiqkXcmsesFhxzX7iurAQAQCZOm7iwMWxQKcAjXCZrgSZWRQy6mU224sX3HTArHahmLJ9Iw+WYAua5qBJsiN6PC7v5tfhdsgGD46DHMnOecxvkkPolDUyBa7d7xwgm\r\n</X509Certificate>\r\n</X509Data>\r\n</KeyInfo>\r\n</Signature>\r\n</NFe>',
            ),
            v.description(
              'XML text of the invoice, not the URL. This field is very important for external marketplace integrations such as Mercado Libre.',
            ),
          ),
        ),
        invoiceKey: v.optional(v.pipe(v.nullable(v.string()), v.description(''))),
        invoiceNumber: v.pipe(
          v.nullable(v.string()),
          v.description('Number that identifies the invoice.'),
        ),
        invoiceUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
            ),
          ),
        ),
        invoiceValue: v.pipe(
          v.optional(v.string(), '2499'),
          v.description(
            'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
          ),
        ),
        issuanceDate: v.pipe(
          v.string(),
          v.description('Issuance date of the invoice. You must add date and time in this field.'),
          v.metadata({ examples: ['2019-01-31T18:25:43-05:00'] }),
        ),
        items: v.pipe(
          v.array(Item1Schema),
          v.description('Array containing the SKUs that are being invoiced.'),
        ),
        trackingNumber: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
            ),
          ),
        ),
        trackingUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The URL used to track the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
            ),
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of invoice. There are two possible values: **Output** and **Input**. The Output type should be used when the invoice you are sending is a selling invoice. The Input type should be used when you send a return invoice.',
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            date: v.pipe(
              v.string(),
              v.description('Date and time when the notification was received.'),
            ),
            orderId: v.pipe(
              v.string(),
              v.description('Identification of the order in the seller.'),
            ),
            receipt: v.pipe(
              v.string(),
              v.description('Protocol code generated by the update. It may be `null`.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              date: '2014-02-07T15:22:56.7612218-02:00',
              orderId: '123543123',
              receipt: '38e0e47da2934847b489216d208cfd91',
            },
          ],
        }),
      ),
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
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['000030711'] })),
        courier: v.pipe(
          v.nullable(v.string()),
          v.description('The name of the carrier responsible for delivering the order.'),
        ),
        dispatchedDate: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Date when the package was dispatched. For example, 2023-01-08T13:16:13.4617653+00:00.',
          ),
        ),
        trackingNumber: v.pipe(
          v.string(),
          v.description('The number code that identifies the order tracking.'),
        ),
        trackingUrl: v.pipe(v.nullable(v.string()), v.description('Package tracking URL.')),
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
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['000030711'] })),
        deliveredDate: v.pipe(
          v.optional(v.nullable(v.string()), '2022-10-01 21:15'),
          v.description(
            'Date and time of when the package was delivered. Note that it is different from the tracking date parameter. The `deliveredDate` format is `yyyy-mm-dd hh:mm`.',
          ),
        ),
        events: v.pipe(v.array(EventSchema), v.description('')),
        isDelivered: v.boolean(),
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
    .input(
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
    )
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
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        paymentId: v.pipe(
          v.string(),
          v.metadata({ examples: ['F5C1A4E20D3B4E07B7E871F5B5BC9F91'] }),
        ),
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
    .input(
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })) }),
    ),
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
      v.object({
        clientEmail: v.pipe(v.string(), v.metadata({ examples: ['customer@mail.com'] })),
        page: v.pipe(v.string(), v.metadata({ examples: ['15'] })),
        per_page: v.pipe(v.string(), v.metadata({ examples: ['15'] })),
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
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['1172452900788-01'] })),
        clientEmail: v.pipe(v.string(), v.metadata({ examples: ['customer@mail.com'] })),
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
    .input(v.object({ maxlot: v.optional(v.string(), '{{maxLot}}') }))
    .output(v.array(GetfeedorderstatusSchema)),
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
      v.pipe(
        v.partial(
          v.object({
            approximateAgeOfOldestMessageInSeconds: v.pipe(
              v.number(),
              v.description(
                'Aproximate age of the oldest message in the feed, measured in seconds.',
              ),
            ),
            filter: v.pipe(
              v.partial(
                v.object({
                  disableSingleFire: v.pipe(
                    v.boolean(),
                    v.description(
                      'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
                    ),
                  ),
                  expression: v.pipe(
                    v.string(),
                    v.description(
                      'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is `FromOrders`.',
                    ),
                  ),
                  status: v.pipe(
                    v.array(
                      v.pipe(v.string(), v.description('Order status to be filtered in the feed.')),
                    ),
                    v.description(
                      'List of order statuses that should be included in the feed. This should only be used in case `type` is `FromWorkflow`.',
                    ),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description(
                      'Determines what orders appear in the feed and how they are filtered. If a feed has the `FromWorkflow` type configuration, it will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field. A feed with the `FromOrders` type configuration gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions set in the `expression` field.',
                    ),
                  ),
                }),
              ),
              v.description('Information on how orders are filtered to show on the feed.'),
            ),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Current number of messages in the feed, including messages that may not be visible due to time out after retrieval.',
              ),
            ),
            queue: v.pipe(
              v.partial(
                v.object({
                  MessageRetentionPeriodInSeconds: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Maximum life span of an order update after it gets to the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
                    ),
                  ),
                  visibilityTimeoutInSeconds: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Period of time for which an item is not visible in the feed after it has been retrieved with the Get feed items request. Measured in seconds.',
                    ),
                  ),
                }),
              ),
              v.description('Information that define the functioning of the queue.'),
            ),
          }),
        ),
        v.metadata({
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
      v.object({
        clientEmail: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['customer@mail.com'] })),
        ),
        page: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10'] }))),
        per_page: v.optional(v.pipe(v.string(), v.metadata({ examples: ['15'] }))),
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
