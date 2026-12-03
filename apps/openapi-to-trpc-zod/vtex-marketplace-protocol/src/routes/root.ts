import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const rootRouter = t.router({
  postAccountNameVtexcommercestableComBrApiOrderIntegrationOrders: t.procedure
    .input(
      z.object({
        an: z
          .string()
          .meta({ examples: ['apiexamples'] })
          .exactOptional(),
        accountName: z.string().default('apiexamples'),
        affiliateId: z.string().meta({ examples: ['MKP'] }),
        allowFranchises: z
          .boolean()
          .meta({
            description:
              'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
            examples: [false],
          }),
        clientProfileData: ClientProfileDataSchema,
        connectorEndpoint: z
          .string()
          .meta({
            description:
              "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
            examples: ['https://{{externalconnector.com}}/api/vtex'],
          })
          .exactOptional(),
        connectorName: z
          .string()
          .meta({
            description:
              'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
            examples: ['connectorName'],
          })
          .exactOptional(),
        customData: CustomDataSchema.exactOptional(),
        invoiceData: InvoiceDataSchema,
        items: z.array(ItemSchema),
        marketplaceOrderId: z
          .string()
          .meta({
            description: "String that indicates the order's ID in the marketplace.",
            examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
          }),
        marketplaceOrderStatus: z
          .string()
          .meta({
            description:
              'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
            examples: ['new'],
          }),
        marketplacePaymentValue: z
          .int()
          .meta({
            description:
              'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
            examples: [11050],
          }),
        pickupAccountName: z
          .string()
          .meta({
            description:
              'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
            examples: ['accountName'],
          })
          .exactOptional(),
        shippingData: ShippingDataSchema,
      }),
    )
    .output(DeliverybysellerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatus: t.procedure
    .input(
      z.object({
        an: z
          .string()
          .meta({ examples: ['apiexamples'] })
          .exactOptional(),
        accountName: z.string().default('apiexamples'),
        connectorEndpoint: z
          .string()
          .meta({
            description:
              "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
            examples: ['https://{{externalconnector.com}}/api/vtex'],
          }),
        connectorName: z
          .string()
          .meta({
            description:
              'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
            examples: ['connectorName'],
          }),
        marketplaceOrderId: z
          .string()
          .meta({
            description: "String that indicates the order's ID in the marketplace.",
            examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
          }),
        marketplaceOrderStatus: z
          .string()
          .meta({
            description:
              'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
            examples: ['new'],
          }),
      }),
    )
    .output(ApproveorderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrders: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        sc: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        affiliateId: z.string().meta({ examples: ['MKP'] }),
        clientProfileData: z
          .object({
            corporateDocument: z
              .string()
              .nullable()
              .meta({
                description: 'Corporate document, if the customer is a legal entity.',
                examples: ['12345678000100'],
              })
              .exactOptional(),
            corporateName: z
              .string()
              .nullable()
              .meta({
                description: 'Company name, if the customer is a legal entity.',
                examples: ['company-name'],
              })
              .exactOptional(),
            corporatePhone: z
              .string()
              .nullable()
              .meta({
                description: 'Corporate phone number, if the customer is a legal entity.',
                examples: ['+551100988887777'],
              })
              .exactOptional(),
            document: z
              .string()
              .meta({
                description:
                  'Document informed by the customer. Validation depends on the country.',
                examples: ['123456789'],
              }),
            documentType: z
              .string()
              .meta({
                description: 'Type of the document informed by the customer.',
                examples: ['cpf'],
              }),
            email: z
              .string()
              .meta({
                description: "Customer's email address.",
                examples: ['customer@examplemail.com'],
              }),
            firstName: z
              .string()
              .meta({ description: "Customer's first name.", examples: ['first-name'] }),
            isCorporate: z
              .boolean()
              .nullable()
              .meta({ description: '`true` if the customer is a legal entity.', examples: [false] })
              .exactOptional(),
            lastName: z
              .string()
              .meta({ description: "Customer's last name.", examples: ['last-name'] }),
            phone: z
              .string()
              .meta({ description: "Customer's phone number.", examples: ['+55110988887777'] })
              .exactOptional(),
            stateInscription: z
              .string()
              .nullable()
              .meta({
                description: 'State inscription, if the customer is a legal entity.',
                examples: ['12345678'],
              })
              .exactOptional(),
            tradeName: z
              .string()
              .nullable()
              .meta({
                description: 'Trade name, if the customer is a legal entity.',
                examples: ['trade-name'],
              })
              .exactOptional(),
          })
          .meta({ description: "Customer's profile information." }),
        isCreatedAsync: z
          .boolean()
          .meta({
            description:
              'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
            examples: [false],
          })
          .exactOptional(),
        items: z
          .array(
            z
              .object({
                attachments: z
                  .array(z.string())
                  .meta({ description: 'Array containing information on attachments.' })
                  .exactOptional(),
                bundleItems: z
                  .array(
                    z.object({
                      id: z
                        .int()
                        .meta({ description: 'Service identifier.', examples: [1034] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'Service name.', examples: ['name-example'] })
                        .exactOptional(),
                      price: z
                        .int()
                        .meta({
                          description: 'Service price. The last two digits are the cents.',
                          examples: [199],
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({ description: 'Service type.', examples: ['type-example'] })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Information on services sold along with the SKU. Example: a gift package.',
                  })
                  .exactOptional(),
                commission: z
                  .int()
                  .meta({ description: 'Comission.', examples: [10] })
                  .exactOptional(),
                freightCommission: z
                  .int()
                  .meta({ description: 'Freight comission', examples: [10] })
                  .exactOptional(),
                id: z.string().meta({ description: 'The SKU ID.', examples: ['123'] }),
                isGift: z
                  .boolean()
                  .default(false)
                  .meta({ description: 'Indicates whether the order is a gift.' })
                  .exactOptional(),
                itemAttachment: z
                  .object({
                    content: z
                      .string()
                      .meta({
                        description:
                          'Content referring to the customization requested by the customer.',
                        examples: ['content-example'],
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Attachment name.', examples: ['name-example'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Item attachment.' })
                  .exactOptional(),
                measurementUnit: z
                  .string()
                  .meta({ description: 'SKU measurement unit.', examples: ['g'] })
                  .exactOptional(),
                price: z
                  .int()
                  .meta({
                    description:
                      'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                    examples: [2499],
                  })
                  .exactOptional(),
                priceTags: z
                  .array(
                    z.object({
                      identifier: z
                        .string()
                        .meta({
                          description: 'Price tag identifier.',
                          examples: ['1234abc-5678b-1234c'],
                        })
                        .exactOptional(),
                      isPercentual: z
                        .boolean()
                        .default(false)
                        .meta({
                          description: '`true` if price tag value is applied through a percentage.',
                        })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({
                          description: 'Price tag name.',
                          examples: ['discount@name-1234abc-5678b-1234c'],
                        })
                        .exactOptional(),
                      rawValue: z
                        .int()
                        .meta({ description: 'Price tag value.', examples: [-12] })
                        .exactOptional(),
                      value: z
                        .int()
                        .meta({ description: 'Price tag raw value.', examples: [-1200] })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                  })
                  .exactOptional(),
                quantity: z
                  .int32()
                  .meta({
                    description:
                      'The quantity of items of this specific SKU in the cart to be simulated.',
                    examples: [1],
                  }),
                seller: z
                  .string()
                  .meta({
                    description:
                      'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                    examples: ['1'],
                  }),
                unitMultiplier: z
                  .int()
                  .meta({ description: 'SKU unit multiplier.', examples: [1] })
                  .exactOptional(),
              })
              .meta({ examples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
          )
          .meta({
            description: "Array of objects containing information on each of the order's items.",
          }),
        marketingData: z
          .object({
            utmCampaign: z
              .string()
              .meta({ description: 'UTM campaign', examples: ['Black friday'] })
              .exactOptional(),
            utmMedium: z
              .string()
              .meta({ description: 'UTM medium.', examples: ['CPC'] })
              .exactOptional(),
            utmSource: z
              .string()
              .meta({ description: 'UTM source.', examples: ['Facebook'] })
              .exactOptional(),
            utmiCampaign: z
              .string()
              .meta({
                description: 'utmi_campaign (internal utm)',
                examples: ['utmi_campaign-exmaple'],
              })
              .exactOptional(),
            utmiPage: z
              .string()
              .meta({ description: 'utmi_page (internal utm)', examples: ['utmi_page-example'] })
              .exactOptional(),
            utmiPart: z
              .string()
              .meta({ description: 'utmi_part (internal utm)', examples: ['utmi_part-exmaple'] })
              .exactOptional(),
          })
          .exactOptional(),
        marketplaceOrderId: z
          .string()
          .meta({ description: 'ID of the order in the marketplace.', examples: ['123456789'] }),
        marketplacePaymentValue: z
          .int()
          .meta({ description: 'Value of the payment made to the marketplace.', examples: [100] }),
        marketplaceServicesEndpoint: z
          .string()
          .meta({
            description:
              'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
            examples: ['https://exampleseller.marketplaceservices.com'],
          }),
        openTextField: z
          .string()
          .meta({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
            examples: ['open-text-example'],
          })
          .exactOptional(),
        paymentData: z
          .object({})
          .nullable()
          .default(null)
          .meta({
            description:
              'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
          })
          .exactOptional(),
        shippingData: z
          .object({
            address: z
              .object({
                addressId: z
                  .string()
                  .meta({ description: 'Address ID.', examples: ['Home'] })
                  .exactOptional(),
                addressType: z
                  .string()
                  .meta({
                    description:
                      'Type of address. For example, `Residential` or `Pickup`, among others.',
                    examples: ['residential'],
                  }),
                city: z
                  .string()
                  .meta({
                    description: 'City of the shipping address.',
                    examples: ['Rio de Janeiro'],
                  }),
                complement: z
                  .string()
                  .meta({
                    description: 'Complement to the shipping address in case it applies.',
                    examples: ['3rd floor'],
                  })
                  .exactOptional(),
                country: z
                  .string()
                  .meta({
                    description: 'Three letter ISO code of the country of the shipping address.',
                    examples: ['BRA'],
                  }),
                geoCoordinates: z
                  .array(z.string().meta({ examples: ['00.00000'] }))
                  .meta({
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  })
                  .exactOptional(),
                neighborhood: z
                  .string()
                  .meta({
                    description: 'Neighborhood of the shipping address.',
                    examples: ['Botafogo'],
                  })
                  .exactOptional(),
                number: z
                  .string()
                  .meta({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                    examples: ['300'],
                  }),
                postalCode: z
                  .string()
                  .meta({
                    description: 'Postal Code. Validation depends on the country.',
                    examples: ['12345000'],
                  }),
                receiverName: z
                  .string()
                  .meta({
                    description: 'Name of the person who is going to receive the order.',
                    examples: ['receiver-name'],
                  }),
                reference: z
                  .string()
                  .meta({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                    examples: ['Grey building'],
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .meta({
                    description: 'State of the shipping address.',
                    examples: ['Rio de Janeiro'],
                  }),
                street: z
                  .string()
                  .meta({
                    description: 'Street of the shipping address.',
                    examples: ['Praia de Botafogo'],
                  }),
              })
              .meta({ description: 'Shipping address.' })
              .exactOptional(),
            logisticsInfo: z
              .array(
                z.object({
                  deliveryWindow: z
                    .object({
                      endDateUtc: z
                        .string()
                        .meta({
                          description: 'Delivery window ending day and time in UTC.',
                          examples: ['2021-07-13T23:59:59+00:00'],
                        })
                        .exactOptional(),
                      lisPrice: z
                        .int()
                        .default(0)
                        .meta({ description: 'Delivery window list price.' })
                        .exactOptional(),
                      price: z
                        .int()
                        .default(0)
                        .meta({ description: 'Delivery window price.' })
                        .exactOptional(),
                      startDateUtc: z
                        .string()
                        .meta({
                          description: 'Delivery window starting day and time in UTC.',
                          examples: ['2021-07-13T00:00:00+00:00'],
                        })
                        .exactOptional(),
                      tax: z
                        .int()
                        .default(0)
                        .meta({ description: 'Delivery window tax.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                    })
                    .exactOptional(),
                  itemIndex: z
                    .int()
                    .meta({
                      description: 'Index of the item in the `items` array, starting from 0.',
                      examples: [0],
                    }),
                  lockTTL: z
                    .string()
                    .meta({ description: 'Logistics reservation waiting time.', examples: ['8d'] })
                    .exactOptional(),
                  price: z
                    .int()
                    .meta({
                      description:
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                      examples: [1099],
                    }),
                  selectedSla: z
                    .string()
                    .meta({ description: 'Selected shipping option', examples: ['Express'] }),
                  shippingEstimate: z
                    .string()
                    .meta({
                      description: 'Estimated time until delivery for the item.',
                      examples: ['7d'],
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array of objects containing logistics information of each item.',
              })
              .exactOptional(),
            updateStatus: z
              .string()
              .meta({
                description:
                  'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                examples: ['updated'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Shipping information.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfill: t.procedure
    .input(
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
        orderId: z.string().default('MKP-123'),
        sc: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        affiliateId: z.string().meta({ examples: ['MKP'] }),
        marketplaceOrderId: z
          .string()
          .default('123')
          .meta({
            description:
              'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrderFormsSimulation: t.procedure
    .input(
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['marketplaceexample.externalseller.com'] }),
        country: z
          .string()
          .meta({
            description:
              'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            examples: ['USA'],
          })
          .exactOptional(),
        geoCoordinates: z
          .array(z.string().meta({ examples: ['00.00000000'] }))
          .meta({
            description:
              'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
          })
          .exactOptional(),
        items: z
          .array(FulfillmentItemSchema)
          .meta({ description: 'Array containing the cart items.' })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({
            description:
              'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            examples: ['12345678'],
          }),
        sc: z
          .string()
          .meta({
            description:
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
            examples: ['1'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          country: z
            .string()
            .meta({
              description:
                'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
              examples: ['BRA'],
            }),
          items: z
            .array(
              z
                .object({
                  id: z.string().meta({ description: 'SKU ID', examples: ['2000037'] }),
                  listPrice: z
                    .int()
                    .meta({
                      description:
                        'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
                      examples: [67203],
                    }),
                  measurementUnit: z
                    .string()
                    .meta({ description: 'SKU’s measurement unit.', examples: ['un'] }),
                  merchantName: z
                    .string()
                    .meta({
                      description:
                        'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
                      examples: ['mySeller1'],
                    }),
                  offerings: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Service ID.', examples: ['5'] }),
                          name: z
                            .string()
                            .meta({ description: 'Service name.', examples: ['1 year warranty'] }),
                          price: z
                            .int()
                            .meta({
                              description: 'Service price. The last two digits are the cents.',
                              examples: [10000],
                            }),
                          type: z
                            .string()
                            .meta({ description: 'Type of the service.', examples: ['Warranty'] }),
                        })
                        .meta({
                          description:
                            'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                        }),
                    )
                    .meta({
                      description:
                        'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                      examples: [
                        [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
                      ],
                    }),
                  price: z
                    .int()
                    .meta({
                      description:
                        'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
                      examples: [67203],
                    }),
                  priceTags: z
                    .array(
                      z
                        .string()
                        .meta({
                          description: 'Promotions applied to the SKU.',
                          examples: ['promotion 1'],
                        }),
                    )
                    .meta({ description: 'List with the promotions applied to the SKU.' }),
                  priceValidUntil: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
                      examples: ['2014-03-01T22:58:28.143'],
                    }),
                  quantity: z
                    .int()
                    .default(0)
                    .meta({
                      description:
                        'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                      examples: [1],
                    }),
                  requestIndex: z
                    .int()
                    .meta({
                      description: 'Position of this item in the original array (request).',
                      examples: [0],
                    }),
                  seller: z
                    .string()
                    .meta({
                      description:
                        'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
                      examples: ['1'],
                    }),
                  unitMultiplier: z
                    .int()
                    .meta({
                      description: 'SKU unit multiplier. The default value is 1.',
                      examples: [1],
                    }),
                })
                .meta({ description: 'Contains the data about each SKU in the cart.' }),
            )
            .meta({
              description: 'Contains the data about each SKU in the cart.',
              examples: [
                [
                  {
                    id: '2000037',
                    listPrice: 67203,
                    measurementUnit: 'un',
                    merchantName: 'mySeller1',
                    offerings: [
                      { id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' },
                    ],
                    price: 67203,
                    priceTags: [],
                    priceValidUntil: '2014-03-01T22:58:28.143',
                    quantity: 1,
                    requestIndex: 0,
                    seller: '1',
                    unitMultiplier: 1,
                  },
                ],
              ],
            }),
          logisticsInfo: z
            .array(
              z
                .object({
                  deliveryChannels: z
                    .array(
                      z
                        .object({
                          id: z
                            .string()
                            .meta({
                              description:
                                'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                              examples: ['pickup-in-point'],
                            }),
                          stockBalance: z
                            .int()
                            .meta({
                              description:
                                'Stock balance for the channel type selected in the previous field.',
                              examples: [20],
                            }),
                        })
                        .meta({
                          description:
                            'Object containing ID and stockbalance of each delivery channel.',
                          examples: [{ id: 'delivery', stockBalance: 179 }],
                        }),
                    )
                    .meta({
                      description: 'Array contains the stock balance for each channel.',
                      examples: [
                        [
                          { id: 'delivery', stockBalance: 179 },
                          { id: 'pickup-in-point', stockBalance: 20 },
                        ],
                      ],
                    }),
                  itemIndex: z
                    .int()
                    .meta({
                      description:
                        'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
                      examples: [0],
                    }),
                  quantity: z
                    .int()
                    .meta({
                      description:
                        'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                      examples: [1],
                    }),
                  shipsTo: z
                    .array(
                      z.string().meta({ description: 'Array of country codes', examples: ['BRA'] }),
                    )
                    .meta({
                      description:
                        'ISO 3-digit code of the countries to where the SKU is delivered.',
                      examples: [['BRA', 'BOL']],
                    }),
                  slas: z
                    .array(
                      z
                        .object({
                          availableDeliveryWindows: z
                            .array(
                              z
                                .object({
                                  endDateUtc: z
                                    .string()
                                    .meta({
                                      description: 'End date of the delivery window.',
                                      examples: ['2013-02-04T13:00:00+00:00'],
                                    }),
                                  price: z
                                    .int()
                                    .meta({
                                      description:
                                        'Extra price for scheduled delivery. The last two digits are the cents.',
                                      examples: [0],
                                    }),
                                  startDateUtc: z
                                    .string()
                                    .meta({
                                      description: 'Start date of the delivery window.',
                                      examples: ['2013-02-04T08:00:00+00:00'],
                                    }),
                                })
                                .meta({
                                  description: 'Object with delivery windows information.',
                                  examples: [
                                    {
                                      endDateUtc: '2013-02-04T13:00:00+00:00',
                                      price: 0,
                                      startDateUtc: '2013-02-04T08:00:00+00:00',
                                    },
                                  ],
                                }),
                            )
                            .meta({
                              description: 'Contains the delivery windows available for the SLA.',
                              examples: [
                                [
                                  {
                                    endDateUtc: '2013-02-04T13:00:00+00:00',
                                    price: 0,
                                    startDateUtc: '2013-02-04T08:00:00+00:00',
                                  },
                                  {
                                    endDateUtc: '2014-02-04T13:00:00+00:00',
                                    price: 100,
                                    startDateUtc: '2014-02-04T08:00:00+00:00',
                                  },
                                ],
                              ],
                            }),
                          deliveryChannel: z
                            .string()
                            .meta({
                              description:
                                'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                              examples: ['pickup-in-point'],
                            }),
                          id: z
                            .string()
                            .meta({
                              description: 'Identifier of the delivery method.',
                              examples: ['Curbside pickup'],
                            }),
                          name: z
                            .string()
                            .meta({
                              description: 'Name of the delivery method.',
                              examples: ['Curbside pickup'],
                            }),
                          pickupStoreInfo: z
                            .object({
                              additionalInfo: z
                                .string()
                                .meta({
                                  description:
                                    'Description or extra information about the pickup point.',
                                  examples: ['Pick up your order at the cashier.'],
                                }),
                              address: z
                                .object({
                                  addressId: z
                                    .string()
                                    .meta({
                                      description: 'Identifies the pickup point.',
                                      examples: ['548304ed-dd40-4416-b12b-4b32bfa7b1e0'],
                                    }),
                                  addressType: z
                                    .string()
                                    .meta({
                                      description: 'The possible value is pickup.',
                                      examples: ['pickup'],
                                    }),
                                  city: z
                                    .string()
                                    .meta({
                                      description: "Pickup point's city.",
                                      examples: ['Rio de Janeiro'],
                                    }),
                                  complement: z
                                    .string()
                                    .meta({
                                      description: 'Complement of the pickup point address.',
                                      examples: ['2nd floor'],
                                    }),
                                  country: z
                                    .string()
                                    .meta({
                                      description:
                                        '3-digit ISO code of the country where the pickup point is located.',
                                      examples: ['BRA'],
                                    }),
                                  geoCoordinates: z
                                    .array(
                                      z
                                        .number()
                                        .meta({
                                          description:
                                            'Contains the geographic coordinates of the pickup point.',
                                          examples: [25.401705],
                                        }),
                                    )
                                    .meta({
                                      description:
                                        'Contains the geographic coordinates of the pickup point.',
                                      examples: [[-49.334934, 25.401705]],
                                    }),
                                  neighborhood: z
                                    .string()
                                    .meta({
                                      description:
                                        'Neighborhood where the pickup point is located.',
                                      examples: ['Botafogo'],
                                    }),
                                  number: z
                                    .string()
                                    .meta({
                                      description: 'Address number of the pickup point.',
                                      examples: ['100'],
                                    }),
                                  postalCode: z
                                    .string()
                                    .meta({
                                      description:
                                        'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                                      examples: ['82320-040'],
                                    }),
                                  receiverName: z
                                    .string()
                                    .nullable()
                                    .meta({
                                      description:
                                        'Name of the person who will receive the product. May be sent as `null`.',
                                      examples: ['Juliana'],
                                    }),
                                  reference: z
                                    .string()
                                    .nullable()
                                    .meta({
                                      description: 'A reference for the pickup point address. ',
                                      examples: ['Right next to the Unicorn statue.'],
                                    }),
                                  state: z
                                    .string()
                                    .meta({
                                      description: "Pickup point's state.",
                                      examples: ['RJ'],
                                    }),
                                  street: z
                                    .string()
                                    .meta({
                                      description: 'Street where the pickup point is located.',
                                      examples: ['Rua Praia de Botafogo'],
                                    }),
                                })
                                .meta({
                                  description: 'Address data of the pickup point.',
                                  examples: [
                                    {
                                      addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                      addressType: 'pickup',
                                      city: 'Curitiba',
                                      complement: 'Loja 10',
                                      country: 'BRA',
                                      geoCoordinates: [49.334934, 25.401705],
                                      neighborhood: 'Santa Felicidade',
                                      number: '100',
                                      postalCode: '82320-040',
                                      receiverName: 'Juliana',
                                      reference: 'Right next to the Unicorn statue.',
                                      state: 'PR',
                                      street: 'Rua Domingos Strapasson',
                                    },
                                  ],
                                }),
                              friendlyName: z
                                .string()
                                .meta({
                                  description: 'Friendly name of the pickup point.',
                                  examples: ['Store ABC'],
                                }),
                              isPickupStore: z
                                .boolean()
                                .meta({
                                  description: '`true` if it is a pickup point.',
                                  examples: [true],
                                }),
                            })
                            .nullable()
                            .meta({
                              description:
                                'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                              examples: [
                                {
                                  additionalInfo: '',
                                  address: {
                                    addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                    addressType: 'pickup',
                                    city: 'Curitiba',
                                    complement: 'Loja 10',
                                    country: 'BRA',
                                    geoCoordinates: [49.334934, 25.401705],
                                    neighborhood: 'Santa Felicidade',
                                    number: '100',
                                    postalCode: '82320-040',
                                    receiverName: 'Juliana',
                                    reference: 'Right next to the Unicorn statue.',
                                    state: 'PR',
                                    street: 'Rua Domingos Strapasson',
                                  },
                                  friendlyName: 'Santa Felicidade',
                                  isPickupStore: true,
                                },
                              ],
                            }),
                          price: z
                            .int()
                            .meta({
                              description: 'Delivery price. The two last digits are the cents.',
                              examples: [846],
                            }),
                          shippingEstimate: z
                            .string()
                            .meta({
                              description:
                                'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                              examples: ['19bd'],
                            }),
                        })
                        .meta({
                          description: 'Object with delivery methods information.',
                          examples: [
                            {
                              availableDeliveryWindows: [
                                {
                                  endDateUtc: '2013-02-04T13:00:00+00:00',
                                  price: 0,
                                  startDateUtc: '2013-02-04T08:00:00+00:00',
                                },
                              ],
                              deliveryChannel: 'pickup-in-point',
                              id: 'Curbside pickup',
                              name: 'Curbside pickup',
                              pickupStoreInfo: {
                                additionalInfo: '',
                                address: {
                                  addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                  addressType: 'pickup',
                                  city: 'Curitiba',
                                  complement: 'Loja 10',
                                  country: 'BRA',
                                  geoCoordinates: [49.334934, 25.401705],
                                  neighborhood: 'Santa Felicidade',
                                  number: '100',
                                  postalCode: '82320-040',
                                  receiverName: 'Juliana',
                                  reference: 'Right next to the Unicorn statue.',
                                  state: 'PR',
                                  street: 'Rua Domingos Strapasson',
                                },
                                friendlyName: 'Santa Felicidade',
                                isPickupStore: true,
                              },
                              price: 0,
                              shippingEstimate: '0bd',
                            },
                          ],
                        }),
                    )
                    .meta({
                      description: 'Contains the available delivery methods.',
                      examples: [
                        [
                          {
                            availableDeliveryWindows: [
                              {
                                endDateUtc: '2013-02-04T13:00:00+00:00',
                                price: 0,
                                startDateUtc: '2013-02-04T08:00:00+00:00',
                              },
                            ],
                            deliveryChannel: 'pickup-in-point',
                            id: 'Curbside pickup',
                            name: 'Curbside pickup',
                            pickupStoreInfo: {
                              additionalInfo: '',
                              address: {
                                addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                                addressType: 'pickup',
                                city: 'Curitiba',
                                complement: 'Loja 10',
                                country: 'BRA',
                                geoCoordinates: [49.334934, 25.401705],
                                neighborhood: 'Santa Felicidade',
                                number: '100',
                                postalCode: '82320-040',
                                receiverName: 'Juliana',
                                reference: 'Right next to the Unicorn statue.',
                                state: 'PR',
                                street: 'Rua Domingos Strapasson',
                              },
                              friendlyName: 'Santa Felicidade',
                              isPickupStore: true,
                            },
                            price: 0,
                            shippingEstimate: '0bd',
                          },
                        ],
                      ],
                    }),
                  stockBalance: z
                    .int()
                    .meta({ description: 'Stock balance of the SKU.', examples: [199] }),
                })
                .meta({
                  description: 'An explanation about the purpose of this instance.',
                  examples: [
                    {
                      deliveryChannels: [
                        { id: 'delivery', stockBalance: 179 },
                        { id: 'pickup-in-point', stockBalance: 20 },
                      ],
                      itemIndex: 0,
                      quantity: 1,
                      shipsTo: ['BRA'],
                      slas: [
                        {
                          availableDeliveryWindows: [
                            {
                              endDateUtc: '2013-02-04T13:00:00+00:00',
                              price: 0,
                              startDateUtc: '2013-02-04T08:00:00+00:00',
                            },
                          ],
                          deliveryChannel: 'pickup-in-point',
                          id: 'Curbside pickup',
                          name: 'Curbside pickup',
                          pickupStoreInfo: {
                            additionalInfo: '',
                            address: {
                              addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                              addressType: 'pickup',
                              city: 'Curitiba',
                              complement: 'Loja 10',
                              country: 'BRA',
                              geoCoordinates: [49.334934, 25.401705],
                              neighborhood: 'Santa Felicidade',
                              number: '100',
                              postalCode: '82320-040',
                              receiverName: null,
                              reference: null,
                              state: 'PR',
                              street: 'Rua Domingos Strapasson',
                            },
                            friendlyName: 'Santa Felicidade',
                            isPickupStore: true,
                          },
                          price: 0,
                          shippingEstimate: '0bd',
                        },
                      ],
                      stockBalance: 199,
                    },
                  ],
                }),
            )
            .meta({
              description:
                'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
              examples: [
                [
                  {
                    deliveryChannels: [
                      { id: 'delivery', stockBalance: 179 },
                      { id: 'pickup-in-point', stockBalance: 20 },
                    ],
                    itemIndex: 0,
                    quantity: 1,
                    shipsTo: ['BRA'],
                    slas: [
                      {
                        availableDeliveryWindows: [
                          {
                            endDateUtc: '2013-02-04T13:00:00+00:00',
                            price: 0,
                            startDateUtc: '2013-02-04T08:00:00+00:00',
                          },
                        ],
                        deliveryChannel: 'pickup-in-point',
                        id: 'Curbside pickup',
                        name: 'Curbside pickup',
                        pickupStoreInfo: {
                          additionalInfo: '',
                          address: {
                            addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                            addressType: 'pickup',
                            city: 'Curitiba',
                            complement: 'Loja 10',
                            country: 'BRA',
                            geoCoordinates: [49.334934, 25.401705],
                            neighborhood: 'Santa Felicidade',
                            number: '100',
                            postalCode: '82320-040',
                            receiverName: null,
                            reference: null,
                            state: 'PR',
                            street: 'Rua Domingos Strapasson',
                          },
                          friendlyName: 'Santa Felicidade',
                          isPickupStore: true,
                        },
                        price: 0,
                        shippingEstimate: '0bd',
                      },
                    ],
                    stockBalance: 199,
                  },
                ],
              ],
            }),
          postalCode: z
            .string()
            .meta({
              description:
                'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
              examples: ['80250000'],
            }),
        })
        .meta({
          description: 'Expected response body of fulfillment simulation',
          examples: [
            {
              country: 'BRA',
              items: [
                {
                  id: '2000037',
                  listPrice: 67203,
                  measurementUnit: 'un',
                  merchantName: 'mySeller1',
                  offerings: [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
                  price: 67203,
                  priceTags: [],
                  priceValidUntil: '2014-03-01T22:58:28.143',
                  quantity: 1,
                  requestIndex: 0,
                  seller: '1',
                  unitMultiplier: 1,
                },
              ],
              logisticsInfo: [
                {
                  deliveryChannels: [
                    { id: 'delivery', stockBalance: 179 },
                    { id: 'pickup-in-point', stockBalance: 20 },
                  ],
                  itemIndex: 0,
                  quantity: 1,
                  shipsTo: ['BRA'],
                  slas: [
                    {
                      availableDeliveryWindows: [
                        {
                          endDateUtc: '2013-02-04T13:00:00+00:00',
                          price: 0,
                          startDateUtc: '2013-02-04T08:00:00+00:00',
                        },
                      ],
                      deliveryChannel: 'pickup-in-point',
                      id: 'Curbside pickup',
                      name: 'Curbside pickup',
                      pickupStoreInfo: {
                        additionalInfo: '',
                        address: {
                          addressId: '548304ed-dd40-4416-b12b-4b32bfa7b1e0',
                          addressType: 'pickup',
                          city: 'Curitiba',
                          complement: 'Loja 10',
                          country: 'BRA',
                          geoCoordinates: [49.334934, 25.401705],
                          neighborhood: 'Santa Felicidade',
                          number: '100',
                          postalCode: '82320-040',
                          receiverName: 'Juliana',
                          reference: 'Next to the unicorn statue',
                          state: 'PR',
                          street: 'Rua Domingos Strapasson',
                        },
                        friendlyName: 'Santa Felicidade',
                        isPickupStore: true,
                      },
                      price: 0,
                      shippingEstimate: '0bd',
                    },
                  ],
                  stockBalance: 199,
                },
              ],
              postalCode: '80250000',
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrders: t.procedure
    .input(
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['https://marketplaceexample.externalseller.com'] }),
        clientProfileData: z
          .object({
            corporateDocument: z
              .string()
              .nullable()
              .meta({
                description: 'Corporate document, if the customer is a legal entity.',
                examples: ['12345678000100'],
              })
              .exactOptional(),
            corporateName: z
              .string()
              .nullable()
              .meta({
                description: 'Company name, if the customer is a legal entity.',
                examples: ['company-name'],
              })
              .exactOptional(),
            corporatePhone: z
              .string()
              .nullable()
              .meta({
                description: 'Corporate phone number, if the customer is a legal entity.',
                examples: ['+551100988887777'],
              })
              .exactOptional(),
            document: z
              .string()
              .meta({
                description: 'Document number informed by the customer.',
                examples: ['123456789'],
              }),
            documentType: z
              .string()
              .meta({
                description: 'Type of the document informed by the customer.',
                examples: ['cpf'],
              }),
            email: z
              .string()
              .meta({
                description: "Customer's email address.",
                examples: ['customer@examplemail.com'],
              }),
            firstName: z
              .string()
              .meta({ description: "Customer's first name.", examples: ['first-name'] }),
            isCorporate: z
              .boolean()
              .nullable()
              .default(false)
              .meta({ description: '`true` if the customer is a legal entity.' }),
            lastName: z
              .string()
              .meta({ description: "Customer's last name.", examples: ['last-name'] }),
            phone: z
              .string()
              .meta({ description: "Customer's phone number.", examples: ['+55110988887777'] })
              .exactOptional(),
            stateInscription: z
              .string()
              .nullable()
              .meta({
                description: 'State inscription, if the customer is a legal entity.',
                examples: ['12345678'],
              })
              .exactOptional(),
            tradeName: z
              .string()
              .nullable()
              .meta({
                description: 'Trade name, if the customer is a legal entity.',
                examples: ['trade-name'],
              })
              .exactOptional(),
          })
          .meta({ description: "Customer's profile information." })
          .exactOptional(),
        items: z
          .array(
            z.object({
              attachments: z
                .array(z.any())
                .meta({ description: 'Array containing information on attachments.' })
                .exactOptional(),
              bundleItems: z
                .array(BundleItemsItemSchema)
                .meta({
                  description:
                    'Information on services sold along with the SKU. Example: a gift package.',
                })
                .exactOptional(),
              commission: z
                .int()
                .meta({ description: 'Comission.', examples: [0] })
                .exactOptional(),
              freightCommission: z
                .int()
                .meta({ description: 'Freight comission.', examples: [0] })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'SKU ID.', examples: ['123456789abc'] })
                .exactOptional(),
              isGift: z
                .boolean()
                .meta({ description: '`true` if the item is a gift.' })
                .exactOptional(),
              itemsAttachment: z
                .array(ItemAttachmentSchema)
                .meta({ description: 'Attachments sold with the SKU.' })
                .exactOptional(),
              measurementUnit: z
                .string()
                .meta({ description: 'SKU measurement unit.', examples: ['g'] })
                .exactOptional(),
              price: z
                .int()
                .meta({
                  description:
                    'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
                  examples: [2499],
                })
                .exactOptional(),
              priceTags: z
                .array(
                  z.object({
                    identifier: z
                      .string()
                      .meta({
                        description: 'Price tag identifier.',
                        examples: ['1234abc-5678b-1234c'],
                      })
                      .exactOptional(),
                    isPercentual: z
                      .boolean()
                      .meta({
                        description: '`true` if price tag value is applied through a percentage.',
                        examples: [false],
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({
                        description: 'Price tag name.',
                        examples: ['discount@name-1234abc-5678b-1234c'],
                      })
                      .exactOptional(),
                    rawValue: z
                      .int()
                      .meta({ description: 'Price tag value.', examples: [-12] })
                      .exactOptional(),
                    value: z
                      .int()
                      .meta({ description: 'Price tag raw value.', examples: [-1200] })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                })
                .exactOptional(),
              quantity: z
                .int()
                .meta({ description: 'Quantity of the item.', examples: [1] })
                .exactOptional(),
              seller: z
                .string()
                .meta({
                  description: 'ID of the seller registered in VTEX.',
                  examples: ['seller-example'],
                })
                .exactOptional(),
              unitMultiplier: z
                .int()
                .meta({ description: 'SKU unit multiplier.', examples: [1] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array of objects containing data about each SKU in the cart.' })
          .exactOptional(),
        marketingData: z
          .object({
            utmCampaign: z
              .string()
              .meta({ description: 'UTM campaign', examples: ['Black friday'] })
              .exactOptional(),
            utmMedium: z
              .string()
              .meta({ description: 'UTM medium.', examples: ['CPC'] })
              .exactOptional(),
            utmSource: z
              .string()
              .meta({ description: 'UTM source.', examples: ['Facebook'] })
              .exactOptional(),
            utmiCampaign: z
              .string()
              .meta({
                description: 'utmi_campaign (internal utm)',
                examples: ['utmi_campaign-exmaple'],
              })
              .exactOptional(),
            utmiPage: z
              .string()
              .meta({ description: 'utmi_page (internal utm)', examples: ['utmi_page-example'] })
              .exactOptional(),
            utmiPart: z
              .string()
              .meta({ description: 'utmi_part (internal utm)', examples: ['utmi_part-exmaple'] })
              .exactOptional(),
          })
          .meta({
            description:
              'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
          })
          .exactOptional(),
        marketplaceOrderId: z
          .string()
          .meta({
            description: 'Identifies the order in the marketplace.',
            examples: ['1138342255777-01'],
          })
          .exactOptional(),
        marketplacePaymentValue: z
          .int()
          .meta({
            description:
              'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
            examples: [2499],
          })
          .exactOptional(),
        marketplaceServicesEndpoint: z
          .string()
          .meta({
            description:
              'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
            examples: ['https://marketplaceservicesendpoint.myvtex.com/'],
          })
          .exactOptional(),
        openTextField: z
          .string()
          .meta({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
            examples: ['open-text-example'],
          })
          .exactOptional(),
        paymentData: z
          .object({})
          .nullable()
          .default(null)
          .meta({
            description:
              'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
          })
          .exactOptional(),
        shippingData: z
          .object({
            address: z
              .object({
                addressId: z
                  .string()
                  .meta({ description: 'Address ID.', examples: ['Home'] })
                  .exactOptional(),
                addressType: z
                  .string()
                  .meta({
                    description:
                      'Type of address. For example, `Residential` or `Pickup`, among others.',
                    examples: ['residential'],
                  }),
                city: z
                  .string()
                  .meta({
                    description: 'City of the shipping address.',
                    examples: ['Rio de Janeiro'],
                  }),
                complement: z
                  .string()
                  .meta({
                    description: 'Complement to the shipping address in case it applies.',
                    examples: ['3rd floor'],
                  })
                  .exactOptional(),
                country: z
                  .string()
                  .meta({
                    description: 'Three letter ISO code of the country of the shipping address.',
                    examples: ['BRA'],
                  }),
                geoCoordinates: z
                  .array(z.string().meta({ examples: ['00.00000'] }))
                  .meta({
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  })
                  .exactOptional(),
                neighborhood: z
                  .string()
                  .meta({
                    description: 'Neighborhood of the shipping address.',
                    examples: ['Botafogo'],
                  }),
                number: z
                  .string()
                  .meta({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                    examples: ['300'],
                  }),
                postalCode: z
                  .string()
                  .meta({ description: 'Postal Code.', examples: ['12345-000'] }),
                receiverName: z
                  .string()
                  .meta({
                    description: 'Name of the person who is going to receive the order.',
                    examples: ['receiver-name'],
                  }),
                reference: z
                  .string()
                  .meta({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                    examples: ['Grey building'],
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .meta({
                    description: 'State of the shipping address.',
                    examples: ['Rio de Janeiro'],
                  }),
                street: z
                  .string()
                  .meta({
                    description: 'Street of the shipping address.',
                    examples: ['Praia de Botafogo'],
                  }),
              })
              .meta({ description: 'Shipping address.' })
              .exactOptional(),
            logisticsInfo: z
              .array(
                z.object({
                  deliveryWindow: z
                    .object({
                      endDateUtc: z
                        .string()
                        .meta({
                          description: 'Scheduled delivery window end date in UTC.',
                          examples: ['2016-04-20T12:00:00+00:00'],
                        })
                        .exactOptional(),
                      listPrice: z
                        .number()
                        .meta({
                          description: 'Scheduled delivery window list price.',
                          examples: [10],
                        })
                        .exactOptional(),
                      startDateUtc: z
                        .string()
                        .meta({
                          description: 'Scheduled delivery window start date in UTC.',
                          examples: ['2016-04-20T08:00:00+00:00'],
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Scheduled delivery window information, in case it applies to the item.',
                    })
                    .exactOptional(),
                  itemIndex: z
                    .int()
                    .meta({
                      description: 'Index of the item in the `items` array, starting from 0.',
                      examples: [0],
                    }),
                  lockTTL: z
                    .string()
                    .meta({ description: 'Logistics reservation waiting time.', examples: ['8d'] })
                    .exactOptional(),
                  price: z
                    .int()
                    .meta({
                      description:
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                      examples: [1099],
                    }),
                  selectedSla: z
                    .string()
                    .meta({ description: 'Selected shipping option', examples: ['Express'] }),
                  shippingEstimate: z
                    .string()
                    .meta({
                      description: 'Estimated time until delivery for the item.',
                      examples: ['7d'],
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array of objects containing logistics information of each item.',
              })
              .exactOptional(),
            updateStatus: z
              .string()
              .meta({
                description:
                  'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                examples: ['updated'],
              })
              .exactOptional(),
          })
          .meta({ description: 'Shipping information.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrdersOrderIdCancel: t.procedure
    .input(
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['marketplaceexample.externalseller.com'] }),
        orderId: z.string().default('1138342255777-01'),
        marketplaceOrderId: z
          .string()
          .default('1138342255777-01')
          .meta({
            description:
              'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrdersSellerOrderIdFulfill: t.procedure
    .input(
      z.object({
        fulfillmentEndpoint: z
          .string()
          .meta({ examples: ['https://marketplaceexample.externalseller.com'] }),
        sellerOrderId: z.string().meta({ examples: ['00-1268540501456-01'] }),
        marketplaceOrderId: z
          .string()
          .meta({
            description:
              'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
            examples: ['1138342255777-01'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancel: t.procedure
    .input(
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
        reason: z
          .string()
          .meta({
            description: "Insert here the reason for the order's cancellation.",
            examples: ['Product is unavailable'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoice: t.procedure
    .input(
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
        courier: z
          .string()
          .meta({ description: 'Courier, if available on invoice.', examples: ['courier-example'] })
          .exactOptional(),
        invoiceNumber: z.string().meta({ description: 'Invoice number', examples: ['NFe-00002'] }),
        invoiceValue: z
          .int()
          .meta({ description: 'Invoice value.', examples: [6000] })
          .exactOptional(),
        issuanceDate: z
          .string()
          .meta({ description: 'Issuance date.', examples: ['2021-05-21T10:00:00'] })
          .exactOptional(),
        items: z
          .array(
            z
              .object({
                id: z.string().meta({ description: 'SKU ID.', examples: ['6'] }),
                price: z.int().meta({ description: 'Price of the item.', examples: [5500] }),
                quantity: z
                  .int()
                  .meta({
                    description: 'Quantity of items of the SKU in the cart.',
                    examples: [1],
                  }),
              })
              .meta({ description: '' }),
          )
          .meta({ description: 'Array containing the order items.' }),
        trackingNumber: z
          .string()
          .meta({ description: 'Tracking number.', examples: ['12345678abc'] })
          .exactOptional(),
        trackingUrl: z
          .string()
          .meta({
            description: 'Tracking URL.',
            examples: ['https://courier-example.com/tracking'],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
            examples: ['Output'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumber: t.procedure
    .input(
      z.object({
        marketplaceServicesEndpoint: z
          .string()
          .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
        invoiceNumber: z.string().meta({ examples: ['NFe-00002'] }),
        courier: z
          .string()
          .meta({ description: 'Courier.', examples: ['courier-example'] })
          .exactOptional(),
        dispatchedDate: z
          .string()
          .meta({ description: 'Date of order dispatch.', examples: ['2021-06-09'] })
          .exactOptional(),
        trackingNumber: z
          .string()
          .meta({ description: 'Tracking number.', examples: ['12345678abc'] })
          .exactOptional(),
        trackingUrl: z
          .string()
          .meta({
            description: 'Tracking URL.',
            examples: ['https://courier-example.com/tracking'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTracking:
    t.procedure
      .input(
        z.object({
          marketplaceServicesEndpoint: z
            .string()
            .meta({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
          marketplaceOrderId: z.string().meta({ examples: ['1138342255777-01'] }),
          invoiceNumber: z.string().meta({ examples: ['NFe-00002'] }),
          events: z
            .array(
              z.object({
                city: z
                  .string()
                  .meta({
                    description: 'City where the event ocurred.',
                    examples: ['Rio de Janeiro'],
                  })
                  .exactOptional(),
                date: z
                  .string()
                  .meta({ description: 'Date when event ocurred.', examples: ['2021-03-16'] })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({
                    description: 'Description of the event.',
                    examples: ['Order delivered.'],
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .meta({
                    description: 'State where the event ocurred.',
                    examples: ['Rio de Janeiro'],
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array containing information on each tracking event received.' })
            .exactOptional(),
          isDelivered: z
            .boolean()
            .meta({
              description: 'Indicates if order has been delivered. `false` if it is in transit.',
              examples: [true],
            }),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
