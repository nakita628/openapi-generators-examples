import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApproveorderSchema,
  BundleItemsItemSchema,
  ClientProfileDataSchema,
  CustomDataSchema,
  DeliverybysellerSchema,
  FulfillmentItemSchema,
  InvoiceDataSchema,
  ItemAttachmentSchema,
  ItemSchema,
  ShippingDataSchema,
} from '../components'

export const postAccountNameVtexcommercestableComBrApiOrderIntegrationOrders = os
  .route({
    method: 'POST',
    path: '/{accountName}.vtexcommercestable.com.br/api/order-integration/orders',
    tags: ['External Marketplace'],
    summary: 'New Order Integration',
    description:
      "API to integrate an external channel's order into the VTEX plataform.\n\nThis process is asynchronous and a notification with the order's integration results will be sent to the endpoint specified in the **connectorEndpoint** field in [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template), if the connector uses our App template. The field **connectorName** is also optional for connectors that use our App Template and authenticate using the app's auth cookie. If the account is not informed in the URL host, it should also be defined as a query string parameter in the route: `an={account}`. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
  })
  .input(
    type({
      accountName: type('string'),
      'an?': type('string'),
      affiliateId: type('string'),
      allowFranchises: type('boolean').describe(
        'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
      ),
      clientProfileData: ClientProfileDataSchema,
      'connectorEndpoint?': type('string').describe(
        "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
      ),
      'connectorName?': type('string').describe(
        'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
      ),
      'customData?': CustomDataSchema,
      invoiceData: InvoiceDataSchema,
      items: type(ItemSchema).array(),
      marketplaceOrderId: type('string').describe(
        "String that indicates the order's ID in the marketplace.",
      ),
      marketplaceOrderStatus: type('string').describe(
        'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
      ),
      marketplacePaymentValue: type('number.integer').describe(
        'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
      ),
      'pickupAccountName?': type('string').describe(
        'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
      ),
      shippingData: ShippingDataSchema,
    }),
  )
  .output(DeliverybysellerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatus = os
  .route({
    method: 'PUT',
    path: '/{accountName}.vtexcommercestable.com.br/api/order-integration/orders/status',
    tags: ['External Marketplace'],
    summary: 'Update Order Status',
    description:
      "API request used to update an order status in VTEX.\n\nThis process is asynchronous and a notification with the order's integration results will be sent to the endpoint specified in the **connectiorEndpoint** field or the **connectiorEndpoint** [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template), if the connector uses our App template. The field **connectorName** is also optional for connectors that use our App Template and authenticate using the app's auth cookie. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
  })
  .input(
    type({
      accountName: type('string'),
      'an?': type('string'),
      connectorEndpoint: type('string').describe(
        "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
      ),
      connectorName: type('string').describe(
        'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
      ),
      marketplaceOrderId: type('string').describe(
        "String that indicates the order's ID in the marketplace.",
      ),
      marketplaceOrderStatus: type('string').describe(
        'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
      ),
    }),
  )
  .output(ApproveorderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountNameEnvironmentComBrApiFulfillmentPvtOrders = os
  .route({
    method: 'POST',
    path: '/{accountName}.{environment}.com.br/api/fulfillment/pvt/orders',
    tags: ['External Marketplace'],
    summary: 'Place fulfillment order',
    description:
      "Creates fulfillment order, meaning that it is an order for the seller's side in a sale made through a marketplace. This order assumes the transaction itself has already happened on the marketplace's side and, therfore, cares only about the fulfillment side.\n\r\n\r> If you plan to integrate external orders with possible [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#) be mindful of the `isCreatedAsync` request body field. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
  })
  .input(
    type({
      accountName: type('string'),
      environment: type('string'),
      'sc?': type('string'),
      affiliateId: type('string'),
      clientProfileData: type({
        'corporateDocument?': type('string | null').describe(
          'Corporate document, if the customer is a legal entity.',
        ),
        'corporateName?': type('string | null').describe(
          'Company name, if the customer is a legal entity.',
        ),
        'corporatePhone?': type('string | null').describe(
          'Corporate phone number, if the customer is a legal entity.',
        ),
        document: type('string').describe(
          'Document informed by the customer. Validation depends on the country.',
        ),
        documentType: type('string').describe('Type of the document informed by the customer.'),
        email: type('string').describe("Customer's email address."),
        firstName: type('string').describe("Customer's first name."),
        'isCorporate?': type('boolean | null').describe(
          '`true` if the customer is a legal entity.',
        ),
        lastName: type('string').describe("Customer's last name."),
        'phone?': type('string').describe("Customer's phone number."),
        'stateInscription?': type('string | null').describe(
          'State inscription, if the customer is a legal entity.',
        ),
        'tradeName?': type('string | null').describe(
          'Trade name, if the customer is a legal entity.',
        ),
      }).describe("Customer's profile information."),
      'isCreatedAsync?': type('boolean').describe(
        'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
      ),
      items: type(
        type({
          'attachments?': type('string[]').describe('Array containing information on attachments.'),
          'bundleItems?': type(
            type({
              'id?': type('number.integer').describe('Service identifier.'),
              'name?': type('string').describe('Service name.'),
              'price?': type('number.integer').describe(
                'Service price. The last two digits are the cents.',
              ),
              'type?': type('string').describe('Service type.'),
            }),
          )
            .array()
            .describe('Information on services sold along with the SKU. Example: a gift package.'),
          'commission?': type('number.integer').describe('Comission.'),
          'freightCommission?': type('number.integer').describe('Freight comission'),
          id: type('string').describe('The SKU ID.'),
          'isGift?': type('boolean').describe('Indicates whether the order is a gift.'),
          'itemAttachment?': type({
            'content?': type('string').describe(
              'Content referring to the customization requested by the customer.',
            ),
            'name?': type('string').describe('Attachment name.'),
          }).describe('Item attachment.'),
          'measurementUnit?': type('string').describe('SKU measurement unit.'),
          'price?': type('number.integer').describe(
            'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
          ),
          'priceTags?': type(
            type({
              'identifier?': type('string').describe('Price tag identifier.'),
              'isPercentual?': type('boolean').describe(
                '`true` if price tag value is applied through a percentage.',
              ),
              'name?': type('string').describe('Price tag name.'),
              'rawValue?': type('number.integer').describe('Price tag value.'),
              'value?': type('number.integer').describe('Price tag raw value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            'The quantity of items of this specific SKU in the cart to be simulated.',
          ),
          seller: type('string').describe(
            'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
          ),
          'unitMultiplier?': type('number.integer').describe('SKU unit multiplier.'),
        }),
      )
        .array()
        .describe("Array of objects containing information on each of the order's items."),
      'marketingData?': type({
        'utmCampaign?': type('string').describe('UTM campaign'),
        'utmMedium?': type('string').describe('UTM medium.'),
        'utmSource?': type('string').describe('UTM source.'),
        'utmiCampaign?': type('string').describe('utmi_campaign (internal utm)'),
        'utmiPage?': type('string').describe('utmi_page (internal utm)'),
        'utmiPart?': type('string').describe('utmi_part (internal utm)'),
      }),
      marketplaceOrderId: type('string').describe('ID of the order in the marketplace.'),
      marketplacePaymentValue: type('number.integer').describe(
        'Value of the payment made to the marketplace.',
      ),
      marketplaceServicesEndpoint: type('string').describe(
        'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
      ),
      'openTextField?': type('string').describe(
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
      ),
      'paymentData?': type(type({}))
        .or('null')
        .describe(
          'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
        ),
      shippingData: type({
        'address?': type({
          'addressId?': type('string').describe('Address ID.'),
          addressType: type('string').describe(
            'Type of address. For example, `Residential` or `Pickup`, among others.',
          ),
          city: type('string').describe('City of the shipping address.'),
          'complement?': type('string').describe(
            'Complement to the shipping address in case it applies.',
          ),
          country: type('string').describe(
            'Three letter ISO code of the country of the shipping address.',
          ),
          'geoCoordinates?': type('string[]').describe(
            'Array with two strings with geocoordinates, first latitude, then longitude.',
          ),
          'neighborhood?': type('string').describe('Neighborhood of the shipping address.'),
          number: type('string').describe(
            'Number of the building, house or apartment in the shipping address.',
          ),
          postalCode: type('string').describe('Postal Code. Validation depends on the country.'),
          receiverName: type('string').describe(
            'Name of the person who is going to receive the order.',
          ),
          'reference?': type('string').describe(
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          ),
          state: type('string').describe('State of the shipping address.'),
          street: type('string').describe('Street of the shipping address.'),
        }).describe('Shipping address.'),
        'logisticsInfo?': type(
          type({
            'deliveryWindow?': type({
              'endDateUtc?': type('string').describe('Delivery window ending day and time in UTC.'),
              'lisPrice?': type('number.integer').describe('Delivery window list price.'),
              'price?': type('number.integer').describe('Delivery window price.'),
              'startDateUtc?': type('string').describe(
                'Delivery window starting day and time in UTC.',
              ),
              'tax?': type('number.integer').describe('Delivery window tax.'),
            }).describe(
              'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
            ),
            itemIndex: type('number.integer').describe(
              'Index of the item in the `items` array, starting from 0.',
            ),
            'lockTTL?': type('string').describe('Logistics reservation waiting time.'),
            price: type('number.integer').describe(
              "Shipping price for the item. Does not account for the whole order's shipping price.",
            ),
            selectedSla: type('string').describe('Selected shipping option'),
            'shippingEstimate?': type('string').describe(
              'Estimated time until delivery for the item.',
            ),
          }),
        )
          .array()
          .describe('Array of objects containing logistics information of each item.'),
        'updateStatus?': type('string').describe(
          'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
        ),
      }).describe('Shipping information.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfill = os
  .route({
    method: 'POST',
    path: '/{accountName}.{environment}.com.br/api/fulfillment/pvt/orders/{orderId}/fulfill',
    tags: ['External Marketplace'],
    summary: 'Authorize dispatch for fulfillment order',
    description:
      "Creates fulfillment order, meaning that it is an order for the seller's side in a sale made through a marketplace. This order assumes the transaction itself has already happened on the marketplace's side and, therfore, cares only about the fulfillment side. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
  })
  .input(
    type({
      accountName: type('string'),
      environment: type('string'),
      orderId: type('string'),
      'sc?': type('string'),
      affiliateId: type('string'),
      'marketplaceOrderId?': type('string').describe(
        'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFulfillmentEndpointPvtOrderFormsSimulation = os
  .route({
    method: 'POST',
    path: '/{fulfillmentEndpoint}/pvt/orderForms/simulation',
    tags: ['External Seller'],
    summary: 'Fulfillment simulation - External Seller',
    description:
      'This endpoint may be called upon by VTEX for fulfillment simulation in the external seller different contexts. See examples below.\n\nWhen a [price](https://developers.vtex.com/docs/api-reference/marketplace-apis#post-/notificator/-sellerId-/changenotification/-skuId-/price) or [inventory](https://developers.vtex.com/docs/api-reference/marketplace-apis#post-/notificator/-sellerId-/changenotification/-skuId-/inventory) notification request returns a response with status `200 OK`, it means that the SKU already exists in the marketplace. Whenever this happens, the marketplace will call the seller to get two updated information about the SKU: Price and Inventory.\n\nThe seller needs to have an endpoint implemented in order to receive this call and send a response containing the requested information to the marketplace. We call it the Fulfillment Simulation endpoint.\n\nIf the seller wishes to include other parameters in this call (like account name, or [sales channel](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV) ID), this should be done within their {fulfillmentEndpoint}. This path is then inserted in the marketplace\'s VTEX admin when [configuring a seller](https://help.vtex.com/en/tutorial/configurando-seller--tutorials_392). \n\nThe marketplace will send an object containing an array of items. The seller must use this list to get the updated information about the referred SKUs and send them back to the marketplace, following the response format explained in the API Reference. \n\nThis call is also applied in the Storefront simulation scenario, in which case the request from VTEX does not send the paramenters `country` and `postalCode`. \nThe call\'s payload can be adapted into two scenarios: \n\n- **Displaying items in the storefront**: the address information can be nulled in the request, since they are not mandatory data for this context.   \n- **Making a shopping cart simulation during checkout**: address information must be sent, since this data is needed to calculate freight values. If the address information (including `postalCode` and `country`) is not sent through the call, VTEX interprets the stock balance as zero. Without a valid stock balance, the seller will not be shown as an option during checkout. \n  \n## Request body example - Indexing simulation\n\n```\n{\n    "items": [\n      {\n        "id": "7908010136043",\n        "quantity": 1,\n        "seller": "1",\n      }\n    ],\n    "isCheckedIn": false,\n  }\n``` \n## Request body example - Checkout simulation\n\n```\n{\n    "items": [\n      {\n        "id": "7908010136043",\n        "quantity": 1,\n        "seller": "1",\n      }\n    ],\n    "postalCode": "22270-030",\n    "country": "BRA",\n  }\n```',
  })
  .input(
    type({
      fulfillmentEndpoint: type('string'),
      'country?': type('string').describe(
        'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
      ),
      'geoCoordinates?': type('string[]').describe(
        'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
      ),
      'items?': type(FulfillmentItemSchema).array().describe('Array containing the cart items.'),
      postalCode: type('string').describe(
        'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
      ),
      'sc?': type('string').describe(
        'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
      ),
    }),
  )
  .output(
    type({
      country: type('string').describe(
        'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
      ),
      items: type(
        type({
          id: type('string').describe('SKU ID'),
          listPrice: type('number.integer').describe(
            'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
          ),
          measurementUnit: type('string').describe('SKU’s measurement unit.'),
          merchantName: type('string').describe(
            'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
          ),
          offerings: type(
            type({
              id: type('string').describe('Service ID.'),
              name: type('string').describe('Service name.'),
              price: type('number.integer').describe(
                'Service price. The last two digits are the cents.',
              ),
              type: type('string').describe('Type of the service.'),
            }).describe(
              'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
            ),
          )
            .array()
            .describe(
              'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
            ),
          price: type('number.integer').describe(
            'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
          ),
          priceTags: type(type('string').describe('Promotions applied to the SKU.'))
            .array()
            .describe('List with the promotions applied to the SKU.'),
          priceValidUntil: type('string | null').describe(
            'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
          ),
          quantity: type('number.integer').describe(
            'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
          ),
          requestIndex: type('number.integer').describe(
            'Position of this item in the original array (request).',
          ),
          seller: type('string').describe(
            'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
          ),
          unitMultiplier: type('number.integer').describe(
            'SKU unit multiplier. The default value is 1.',
          ),
        }).describe('Contains the data about each SKU in the cart.'),
      )
        .array()
        .describe('Contains the data about each SKU in the cart.'),
      logisticsInfo: type(
        type({
          deliveryChannels: type(
            type({
              id: type('string').describe(
                'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
              ),
              stockBalance: type('number.integer').describe(
                'Stock balance for the channel type selected in the previous field.',
              ),
            }).describe('Object containing ID and stockbalance of each delivery channel.'),
          )
            .array()
            .describe('Array contains the stock balance for each channel.'),
          itemIndex: type('number.integer').describe(
            'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
          ),
          quantity: type('number.integer').describe(
            'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
          ),
          shipsTo: type(type('string').describe('Array of country codes'))
            .array()
            .describe('ISO 3-digit code of the countries to where the SKU is delivered.'),
          slas: type(
            type({
              availableDeliveryWindows: type(
                type({
                  endDateUtc: type('string').describe('End date of the delivery window.'),
                  price: type('number.integer').describe(
                    'Extra price for scheduled delivery. The last two digits are the cents.',
                  ),
                  startDateUtc: type('string').describe('Start date of the delivery window.'),
                }).describe('Object with delivery windows information.'),
              )
                .array()
                .describe('Contains the delivery windows available for the SLA.'),
              deliveryChannel: type('string').describe(
                'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
              ),
              id: type('string').describe('Identifier of the delivery method.'),
              name: type('string').describe('Name of the delivery method.'),
              pickupStoreInfo: type(
                type({
                  additionalInfo: type('string').describe(
                    'Description or extra information about the pickup point.',
                  ),
                  address: type({
                    addressId: type('string').describe('Identifies the pickup point.'),
                    addressType: type('string').describe('The possible value is pickup.'),
                    city: type('string').describe("Pickup point's city."),
                    complement: type('string').describe('Complement of the pickup point address.'),
                    country: type('string').describe(
                      '3-digit ISO code of the country where the pickup point is located.',
                    ),
                    geoCoordinates: type(
                      type('number').describe(
                        'Contains the geographic coordinates of the pickup point.',
                      ),
                    )
                      .array()
                      .describe('Contains the geographic coordinates of the pickup point.'),
                    neighborhood: type('string').describe(
                      'Neighborhood where the pickup point is located.',
                    ),
                    number: type('string').describe('Address number of the pickup point.'),
                    postalCode: type('string').describe(
                      'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                    ),
                    receiverName: type('string | null').describe(
                      'Name of the person who will receive the product. May be sent as `null`.',
                    ),
                    reference: type('string | null').describe(
                      'A reference for the pickup point address. ',
                    ),
                    state: type('string').describe("Pickup point's state."),
                    street: type('string').describe('Street where the pickup point is located.'),
                  }).describe('Address data of the pickup point.'),
                  friendlyName: type('string').describe('Friendly name of the pickup point.'),
                  isPickupStore: type('boolean').describe('`true` if it is a pickup point.'),
                }),
              )
                .or('null')
                .describe(
                  'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                ),
              price: type('number.integer').describe(
                'Delivery price. The two last digits are the cents.',
              ),
              shippingEstimate: type('string').describe(
                'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
              ),
            }).describe('Object with delivery methods information.'),
          )
            .array()
            .describe('Contains the available delivery methods.'),
          stockBalance: type('number.integer').describe('Stock balance of the SKU.'),
        }).describe('An explanation about the purpose of this instance.'),
      )
        .array()
        .describe(
          'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
        ),
      postalCode: type('string').describe(
        'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
      ),
    }).describe('Expected response body of fulfillment simulation'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFulfillmentEndpointPvtOrders = os
  .route({
    method: 'POST',
    path: '/{fulfillmentEndpoint}/pvt/orders',
    tags: ['External Seller'],
    summary: 'Order placement',
    description:
      'This request is sent by VTEX to the external seller once the customer finishes their checkout, to let the seller know there is a newly placed order. It does that by calling the **Order Placement** endpoint, which needs to be implemented by the seller.\n\nThe marketplace will send information such as the items contained in the cart, the client’s profile data, the shipping data, and the payment data. With all that, the seller will be able to create the order in their own store.',
  })
  .input(
    type({
      fulfillmentEndpoint: type('string'),
      'clientProfileData?': type({
        'corporateDocument?': type('string | null').describe(
          'Corporate document, if the customer is a legal entity.',
        ),
        'corporateName?': type('string | null').describe(
          'Company name, if the customer is a legal entity.',
        ),
        'corporatePhone?': type('string | null').describe(
          'Corporate phone number, if the customer is a legal entity.',
        ),
        document: type('string').describe('Document number informed by the customer.'),
        documentType: type('string').describe('Type of the document informed by the customer.'),
        email: type('string').describe("Customer's email address."),
        firstName: type('string').describe("Customer's first name."),
        isCorporate: type('boolean | null').describe('`true` if the customer is a legal entity.'),
        lastName: type('string').describe("Customer's last name."),
        'phone?': type('string').describe("Customer's phone number."),
        'stateInscription?': type('string | null').describe(
          'State inscription, if the customer is a legal entity.',
        ),
        'tradeName?': type('string | null').describe(
          'Trade name, if the customer is a legal entity.',
        ),
      }).describe("Customer's profile information."),
      'items?': type(
        type({
          'attachments?': type('unknown[]').describe(
            'Array containing information on attachments.',
          ),
          'bundleItems?': type(BundleItemsItemSchema)
            .array()
            .describe('Information on services sold along with the SKU. Example: a gift package.'),
          'commission?': type('number.integer').describe('Comission.'),
          'freightCommission?': type('number.integer').describe('Freight comission.'),
          'id?': type('string').describe('SKU ID.'),
          'isGift?': type('boolean').describe('`true` if the item is a gift.'),
          'itemsAttachment?': type(ItemAttachmentSchema)
            .array()
            .describe('Attachments sold with the SKU.'),
          'measurementUnit?': type('string').describe('SKU measurement unit.'),
          'price?': type('number.integer').describe(
            'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
          ),
          'priceTags?': type(
            type({
              'identifier?': type('string').describe('Price tag identifier.'),
              'isPercentual?': type('boolean').describe(
                '`true` if price tag value is applied through a percentage.',
              ),
              'name?': type('string').describe('Price tag name.'),
              'rawValue?': type('number.integer').describe('Price tag value.'),
              'value?': type('number.integer').describe('Price tag raw value.'),
            }),
          )
            .array()
            .describe(
              'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
            ),
          'quantity?': type('number.integer').describe('Quantity of the item.'),
          'seller?': type('string').describe('ID of the seller registered in VTEX.'),
          'unitMultiplier?': type('number.integer').describe('SKU unit multiplier.'),
        }),
      )
        .array()
        .describe('Array of objects containing data about each SKU in the cart.'),
      'marketingData?': type({
        'utmCampaign?': type('string').describe('UTM campaign'),
        'utmMedium?': type('string').describe('UTM medium.'),
        'utmSource?': type('string').describe('UTM source.'),
        'utmiCampaign?': type('string').describe('utmi_campaign (internal utm)'),
        'utmiPage?': type('string').describe('utmi_page (internal utm)'),
        'utmiPart?': type('string').describe('utmi_part (internal utm)'),
      }).describe(
        'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
      ),
      'marketplaceOrderId?': type('string').describe('Identifies the order in the marketplace.'),
      'marketplacePaymentValue?': type('number.integer').describe(
        'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
      ),
      'marketplaceServicesEndpoint?': type('string').describe(
        'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
      ),
      'openTextField?': type('string').describe(
        'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
      ),
      'paymentData?': type(type({}))
        .or('null')
        .describe(
          'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
        ),
      'shippingData?': type({
        'address?': type({
          'addressId?': type('string').describe('Address ID.'),
          addressType: type('string').describe(
            'Type of address. For example, `Residential` or `Pickup`, among others.',
          ),
          city: type('string').describe('City of the shipping address.'),
          'complement?': type('string').describe(
            'Complement to the shipping address in case it applies.',
          ),
          country: type('string').describe(
            'Three letter ISO code of the country of the shipping address.',
          ),
          'geoCoordinates?': type('string[]').describe(
            'Array with two strings with geocoordinates, first latitude, then longitude.',
          ),
          neighborhood: type('string').describe('Neighborhood of the shipping address.'),
          number: type('string').describe(
            'Number of the building, house or apartment in the shipping address.',
          ),
          postalCode: type('string').describe('Postal Code.'),
          receiverName: type('string').describe(
            'Name of the person who is going to receive the order.',
          ),
          'reference?': type('string').describe(
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          ),
          state: type('string').describe('State of the shipping address.'),
          street: type('string').describe('Street of the shipping address.'),
        }).describe('Shipping address.'),
        'logisticsInfo?': type(
          type({
            'deliveryWindow?': type({
              'endDateUtc?': type('string').describe('Scheduled delivery window end date in UTC.'),
              'listPrice?': type('number').describe('Scheduled delivery window list price.'),
              'startDateUtc?': type('string').describe(
                'Scheduled delivery window start date in UTC.',
              ),
            }).describe('Scheduled delivery window information, in case it applies to the item.'),
            itemIndex: type('number.integer').describe(
              'Index of the item in the `items` array, starting from 0.',
            ),
            'lockTTL?': type('string').describe('Logistics reservation waiting time.'),
            price: type('number.integer').describe(
              "Shipping price for the item. Does not account for the whole order's shipping price.",
            ),
            selectedSla: type('string').describe('Selected shipping option'),
            'shippingEstimate?': type('string').describe(
              'Estimated time until delivery for the item.',
            ),
          }),
        )
          .array()
          .describe('Array of objects containing logistics information of each item.'),
        'updateStatus?': type('string').describe(
          'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
        ),
      }).describe('Shipping information.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFulfillmentEndpointPvtOrdersOrderIdCancel = os
  .route({
    method: 'POST',
    path: '/{fulfillmentEndpoint}/pvt/orders/{orderId}/cancel',
    tags: ['External Seller'],
    summary: 'Marketplace order cancellation',
    description:
      'This request may be sent from VTEX to the external seller in case of order cancelation. For that, the seller will need to implement the Marketplace order cancellation endpoint. Whenever this request is received by the seler, the order should be canceled and the fulfillment flow should not proceed. \n\nFor the seller to: \n\n- **Evaluate a cancellation request:** it is possible to send an empty body as a response to the cancellation request, meaning that the seller is evaluating whether to proceed with the cancellation or not. \n\n- **Confirm the cancellation request:** it is possible to confirm the order cancellation by the marketplace by responding to the call with a body including only one information: the `marketplaceOrderId`, which identifies the order in the marketplace. The seller should use this ID to trigger the cancellation of the corresponding order. The seller should then respond with the same `marketplaceOrderId` and also with the `orderId`, which identifies the order in the seller, the date and time of the notification receipt, and a protocol code that confirms the receipt of the request (which may have the value `null`). \n\n- **Refuse a cancellation request:** it is possible to to [send the Invoice](https://developers.vtex.com/vtex-rest-api/reference/external-seller#send-invoice), meaning that the cancellation has been denied, and the flow continues to the [Order Invoicing](https://developers.vtex.com/vtex-rest-api/docs/external-seller-integration-connector#order-invoicing) step, and the ones that follow it. \n\nThis call should be made twice: once for the *Evaluate cancellation request* scenario, and a second time to *Confirm cancellation* or *Refuse cancellation*.',
  })
  .input(
    type({
      fulfillmentEndpoint: type('string'),
      orderId: type('string'),
      marketplaceOrderId: type('string').describe(
        'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFulfillmentEndpointPvtOrdersSellerOrderIdFulfill = os
  .route({
    method: 'POST',
    path: '/{fulfillmentEndpoint}/pvt/orders/{sellerOrderId}/fulfill',
    tags: ['External Seller'],
    summary: 'Authorize fulfillment',
    description:
      'This request is sent from VTEX to the seller after the payment is approved, to notify them that the fulfillment process can start.',
  })
  .input(
    type({
      fulfillmentEndpoint: type('string'),
      sellerOrderId: type('string'),
      marketplaceOrderId: type('string').describe(
        'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancel = os
  .route({
    method: 'POST',
    path: '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/cancel',
    tags: ['External Seller'],
    summary: 'Cancel order in marketplace',
    description:
      'This request is sent by the external seller to the VTEX marketplace to cancel an order.',
  })
  .input(
    type({
      marketplaceServicesEndpoint: type('string'),
      marketplaceOrderId: type('string'),
      reason: type('string').describe("Insert here the reason for the order's cancellation."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoice = os
  .route({
    method: 'POST',
    path: '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/invoice',
    tags: ['External Seller'],
    summary: 'Send invoice',
    description:
      'This request is sent by the external seller to the VTEX marketplace to send invoice information.\n\nThis can be necessary in a regular order or in the case of a return. The `type` field is used to indicate which of these is the case.',
  })
  .input(
    type({
      marketplaceServicesEndpoint: type('string'),
      marketplaceOrderId: type('string'),
      'courier?': type('string').describe('Courier, if available on invoice.'),
      invoiceNumber: type('string').describe('Invoice number'),
      'invoiceValue?': type('number.integer').describe('Invoice value.'),
      'issuanceDate?': type('string').describe('Issuance date.'),
      items: type(
        type({
          id: type('string').describe('SKU ID.'),
          price: type('number.integer').describe('Price of the item.'),
          quantity: type('number.integer').describe('Quantity of items of the SKU in the cart.'),
        }).describe(''),
      )
        .array()
        .describe('Array containing the order items.'),
      'trackingNumber?': type('string').describe('Tracking number.'),
      'trackingUrl?': type('string').describe('Tracking URL.'),
      type: type('string').describe(
        'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumber = os
  .route({
    method: 'POST',
    path: '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/invoice/{invoiceNumber}',
    tags: ['External Seller'],
    summary: 'Send tracking information',
    description:
      "This request is sent by the external seller to the VTEX marketplace to add tracking information to a given order's invoice, in case it is necessary to do so after the invoice has been sent.",
  })
  .input(
    type({
      marketplaceServicesEndpoint: type('string'),
      marketplaceOrderId: type('string'),
      invoiceNumber: type('string'),
      'courier?': type('string').describe('Courier.'),
      'dispatchedDate?': type('string').describe('Date of order dispatch.'),
      'trackingNumber?': type('string').describe('Tracking number.'),
      'trackingUrl?': type('string').describe('Tracking URL.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTracking =
  os
    .route({
      method: 'POST',
      path: '/{marketplaceServicesEndpoint}/pvt/orders/{marketplaceOrderId}/invoice/{invoiceNumber}/tracking',
      tags: ['External Seller'],
      summary: 'Update tracking status',
      description:
        "This request is sent by the external seller to the VTEX marketplace to update a given order's tracking status.",
    })
    .input(
      type({
        marketplaceServicesEndpoint: type('string'),
        marketplaceOrderId: type('string'),
        invoiceNumber: type('string'),
        'events?': type(
          type({
            'city?': type('string').describe('City where the event ocurred.'),
            'date?': type('string').describe('Date when event ocurred.'),
            'description?': type('string').describe('Description of the event.'),
            'state?': type('string').describe('State where the event ocurred.'),
          }),
        )
          .array()
          .describe('Array containing information on each tracking event received.'),
        isDelivered: type('boolean').describe(
          'Indicates if order has been delivered. `false` if it is in transit.',
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
