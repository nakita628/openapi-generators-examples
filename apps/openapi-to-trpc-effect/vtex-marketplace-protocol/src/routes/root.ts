import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apiexamples'] })),
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          affiliateId: Schema.String.annotate({ jsonSchemaExamples: ['MKP'] }),
          allowFranchises: Schema.Boolean.annotate({
            description:
              'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
            jsonSchemaExamples: [false],
          }),
          clientProfileData: ClientProfileDataSchema,
          connectorEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
              jsonSchemaExamples: ['https://{{externalconnector.com}}/api/vtex'],
            }),
          ),
          connectorName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
              jsonSchemaExamples: ['connectorName'],
            }),
          ),
          customData: Schema.optionalKey(CustomDataSchema),
          invoiceData: InvoiceDataSchema,
          items: Schema.Array(ItemSchema),
          marketplaceOrderId: Schema.String.annotate({
            description: "String that indicates the order's ID in the marketplace.",
            jsonSchemaExamples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
          }),
          marketplaceOrderStatus: Schema.String.annotate({
            description:
              'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
            jsonSchemaExamples: ['new'],
          }),
          marketplacePaymentValue: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
            jsonSchemaExamples: [11050],
          }),
          pickupAccountName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
              jsonSchemaExamples: ['accountName'],
            }),
          ),
          shippingData: ShippingDataSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeliverybysellerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          an: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['apiexamples'] })),
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          connectorEndpoint: Schema.String.annotate({
            description:
              "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
            jsonSchemaExamples: ['https://{{externalconnector.com}}/api/vtex'],
          }),
          connectorName: Schema.String.annotate({
            description:
              'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
            jsonSchemaExamples: ['connectorName'],
          }),
          marketplaceOrderId: Schema.String.annotate({
            description: "String that indicates the order's ID in the marketplace.",
            jsonSchemaExamples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'],
          }),
          marketplaceOrderStatus: Schema.String.annotate({
            description:
              'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
            jsonSchemaExamples: ['new'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApproveorderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          sc: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          affiliateId: Schema.String.annotate({ jsonSchemaExamples: ['MKP'] }),
          clientProfileData: Schema.Struct({
            corporateDocument: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Corporate document, if the customer is a legal entity.',
                jsonSchemaExamples: ['12345678000100'],
              }),
            ),
            corporateName: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Company name, if the customer is a legal entity.',
                jsonSchemaExamples: ['company-name'],
              }),
            ),
            corporatePhone: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Corporate phone number, if the customer is a legal entity.',
                jsonSchemaExamples: ['+551100988887777'],
              }),
            ),
            document: Schema.String.annotate({
              description: 'Document informed by the customer. Validation depends on the country.',
              jsonSchemaExamples: ['123456789'],
            }),
            documentType: Schema.String.annotate({
              description: 'Type of the document informed by the customer.',
              jsonSchemaExamples: ['cpf'],
            }),
            email: Schema.String.annotate({
              description: "Customer's email address.",
              jsonSchemaExamples: ['customer@examplemail.com'],
            }),
            firstName: Schema.String.annotate({
              description: "Customer's first name.",
              jsonSchemaExamples: ['first-name'],
            }),
            isCorporate: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: '`true` if the customer is a legal entity.',
                jsonSchemaExamples: [false],
              }),
            ),
            lastName: Schema.String.annotate({
              description: "Customer's last name.",
              jsonSchemaExamples: ['last-name'],
            }),
            phone: Schema.optionalKey(
              Schema.String.annotate({
                description: "Customer's phone number.",
                jsonSchemaExamples: ['+55110988887777'],
              }),
            ),
            stateInscription: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'State inscription, if the customer is a legal entity.',
                jsonSchemaExamples: ['12345678'],
              }),
            ),
            tradeName: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Trade name, if the customer is a legal entity.',
                jsonSchemaExamples: ['trade-name'],
              }),
            ),
          }).annotate({ description: "Customer's profile information." }),
          isCreatedAsync: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
              jsonSchemaExamples: [false],
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              attachments: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Array containing information on attachments.',
                }),
              ),
              bundleItems: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Service identifier.',
                        jsonSchemaExamples: [1034],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Service name.',
                        jsonSchemaExamples: ['name-example'],
                      }),
                    ),
                    price: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Service price. The last two digits are the cents.',
                        jsonSchemaExamples: [199],
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Service type.',
                        jsonSchemaExamples: ['type-example'],
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Information on services sold along with the SKU. Example: a gift package.',
                }),
              ),
              commission: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Comission.',
                  jsonSchemaExamples: [10],
                }),
              ),
              freightCommission: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Freight comission',
                  jsonSchemaExamples: [10],
                }),
              ),
              id: Schema.String.annotate({
                description: 'The SKU ID.',
                jsonSchemaExamples: ['123'],
              }),
              isGift: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({ description: 'Indicates whether the order is a gift.' }),
              itemAttachment: Schema.optionalKey(
                Schema.Struct({
                  content: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Content referring to the customization requested by the customer.',
                      jsonSchemaExamples: ['content-example'],
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Attachment name.',
                      jsonSchemaExamples: ['name-example'],
                    }),
                  ),
                }).annotate({ description: 'Item attachment.' }),
              ),
              measurementUnit: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU measurement unit.',
                  jsonSchemaExamples: ['g'],
                }),
              ),
              price: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                  jsonSchemaExamples: [2499],
                }),
              ),
              priceTags: Schema.Array(
                Schema.Struct({
                  identifier: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Price tag identifier.',
                      jsonSchemaExamples: ['1234abc-5678b-1234c'],
                    }),
                  ),
                  isPercentual: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description: '`true` if price tag value is applied through a percentage.',
                  }),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Price tag name.',
                      jsonSchemaExamples: ['discount@name-1234abc-5678b-1234c'],
                    }),
                  ),
                  rawValue: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag value.',
                      jsonSchemaExamples: [-12],
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Price tag raw value.',
                      jsonSchemaExamples: [-1200],
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              }),
              quantity: Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'The quantity of items of this specific SKU in the cart to be simulated.',
                jsonSchemaExamples: [1],
              }),
              seller: Schema.String.annotate({
                description:
                  'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                jsonSchemaExamples: ['1'],
              }),
              unitMultiplier: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'SKU unit multiplier.',
                  jsonSchemaExamples: [1],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
          ).annotate({
            description: "Array of objects containing information on each of the order's items.",
          }),
          marketingData: Schema.optionalKey(
            Schema.Struct({
              utmCampaign: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'UTM campaign',
                  jsonSchemaExamples: ['Black friday'],
                }),
              ),
              utmMedium: Schema.optionalKey(
                Schema.String.annotate({ description: 'UTM medium.', jsonSchemaExamples: ['CPC'] }),
              ),
              utmSource: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'UTM source.',
                  jsonSchemaExamples: ['Facebook'],
                }),
              ),
              utmiCampaign: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'utmi_campaign (internal utm)',
                  jsonSchemaExamples: ['utmi_campaign-exmaple'],
                }),
              ),
              utmiPage: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'utmi_page (internal utm)',
                  jsonSchemaExamples: ['utmi_page-example'],
                }),
              ),
              utmiPart: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'utmi_part (internal utm)',
                  jsonSchemaExamples: ['utmi_part-exmaple'],
                }),
              ),
            }),
          ),
          marketplaceOrderId: Schema.String.annotate({
            description: 'ID of the order in the marketplace.',
            jsonSchemaExamples: ['123456789'],
          }),
          marketplacePaymentValue: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Value of the payment made to the marketplace.',
            jsonSchemaExamples: [100],
          }),
          marketplaceServicesEndpoint: Schema.String.annotate({
            description:
              'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
            jsonSchemaExamples: ['https://exampleseller.marketplaceservices.com'],
          }),
          openTextField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
              jsonSchemaExamples: ['open-text-example'],
            }),
          ),
          paymentData: Schema.NullOr(Schema.Struct({}))
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
            }),
          shippingData: Schema.Struct({
            address: Schema.optionalKey(
              Schema.Struct({
                addressId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Address ID.',
                    jsonSchemaExamples: ['Home'],
                  }),
                ),
                addressType: Schema.String.annotate({
                  description:
                    'Type of address. For example, `Residential` or `Pickup`, among others.',
                  jsonSchemaExamples: ['residential'],
                }),
                city: Schema.String.annotate({
                  description: 'City of the shipping address.',
                  jsonSchemaExamples: ['Rio de Janeiro'],
                }),
                complement: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complement to the shipping address in case it applies.',
                    jsonSchemaExamples: ['3rd floor'],
                  }),
                ),
                country: Schema.String.annotate({
                  description: 'Three letter ISO code of the country of the shipping address.',
                  jsonSchemaExamples: ['BRA'],
                }),
                geoCoordinates: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ jsonSchemaExamples: ['00.00000'] }),
                  ).annotate({
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Neighborhood of the shipping address.',
                    jsonSchemaExamples: ['Botafogo'],
                  }),
                ),
                number: Schema.String.annotate({
                  description:
                    'Number of the building, house or apartment in the shipping address.',
                  jsonSchemaExamples: ['300'],
                }),
                postalCode: Schema.String.annotate({
                  description: 'Postal Code. Validation depends on the country.',
                  jsonSchemaExamples: ['12345000'],
                }),
                receiverName: Schema.String.annotate({
                  description: 'Name of the person who is going to receive the order.',
                  jsonSchemaExamples: ['receiver-name'],
                }),
                reference: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                    jsonSchemaExamples: ['Grey building'],
                  }),
                ),
                state: Schema.String.annotate({
                  description: 'State of the shipping address.',
                  jsonSchemaExamples: ['Rio de Janeiro'],
                }),
                street: Schema.String.annotate({
                  description: 'Street of the shipping address.',
                  jsonSchemaExamples: ['Praia de Botafogo'],
                }),
              }).annotate({ description: 'Shipping address.' }),
            ),
            logisticsInfo: Schema.Array(
              Schema.Struct({
                deliveryWindow: Schema.Struct({
                  endDateUtc: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Delivery window ending day and time in UTC.',
                      jsonSchemaExamples: ['2021-07-13T23:59:59+00:00'],
                    }),
                  ),
                  lisPrice: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ description: 'Delivery window list price.' }),
                  price: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ description: 'Delivery window price.' }),
                  startDateUtc: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Delivery window starting day and time in UTC.',
                      jsonSchemaExamples: ['2021-07-13T00:00:00+00:00'],
                    }),
                  ),
                  tax: Schema.Number.check(Schema.isInt())
                    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                    .annotate({ description: 'Delivery window tax.' }),
                }).annotate({
                  description:
                    'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                }),
                itemIndex: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Index of the item in the `items` array, starting from 0.',
                  jsonSchemaExamples: [0],
                }),
                lockTTL: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Logistics reservation waiting time.',
                    jsonSchemaExamples: ['8d'],
                  }),
                ),
                price: Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "Shipping price for the item. Does not account for the whole order's shipping price.",
                  jsonSchemaExamples: [1099],
                }),
                selectedSla: Schema.String.annotate({
                  description: 'Selected shipping option',
                  jsonSchemaExamples: ['Express'],
                }),
                shippingEstimate: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Estimated time until delivery for the item.',
                    jsonSchemaExamples: ['7d'],
                  }),
                ),
              }),
            ).annotate({
              description: 'Array of objects containing logistics information of each item.',
            }),
            updateStatus: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                jsonSchemaExamples: ['updated'],
              }),
            ),
          }).annotate({ description: 'Shipping information.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfill: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('vtexcommercestable')),
          ),
          orderId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('MKP-123'))),
          sc: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          affiliateId: Schema.String.annotate({ jsonSchemaExamples: ['MKP'] }),
          marketplaceOrderId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('123')),
          ).annotate({
            description:
              'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrderFormsSimulation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceexample.externalseller.com'],
          }),
          country: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
              jsonSchemaExamples: ['USA'],
            }),
          ),
          geoCoordinates: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['00.00000000'] })).annotate({
              description:
                'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(FulfillmentItemSchema).annotate({
              description: 'Array containing the cart items.',
            }),
          ),
          postalCode: Schema.String.annotate({
            description:
              'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            jsonSchemaExamples: ['12345678'],
          }),
          sc: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String.annotate({
            description:
              'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
            jsonSchemaExamples: ['BRA'],
          }),
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({
                description: 'SKU ID',
                jsonSchemaExamples: ['2000037'],
              }),
              listPrice: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
                jsonSchemaExamples: [67203],
              }),
              measurementUnit: Schema.String.annotate({
                description: 'SKU’s measurement unit.',
                jsonSchemaExamples: ['un'],
              }),
              merchantName: Schema.String.annotate({
                description:
                  'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
                jsonSchemaExamples: ['mySeller1'],
              }),
              offerings: Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({
                    description: 'Service ID.',
                    jsonSchemaExamples: ['5'],
                  }),
                  name: Schema.String.annotate({
                    description: 'Service name.',
                    jsonSchemaExamples: ['1 year warranty'],
                  }),
                  price: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Service price. The last two digits are the cents.',
                    jsonSchemaExamples: [10000],
                  }),
                  type: Schema.String.annotate({
                    description: 'Type of the service.',
                    jsonSchemaExamples: ['Warranty'],
                  }),
                }).annotate({
                  description:
                    'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                }),
              ).annotate({
                description:
                  'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                jsonSchemaExamples: [
                  [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
                ],
              }),
              price: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
                jsonSchemaExamples: [67203],
              }),
              priceTags: Schema.Array(
                Schema.String.annotate({
                  description: 'Promotions applied to the SKU.',
                  jsonSchemaExamples: ['promotion 1'],
                }),
              ).annotate({ description: 'List with the promotions applied to the SKU.' }),
              priceValidUntil: Schema.NullOr(Schema.String).annotate({
                description:
                  'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
                jsonSchemaExamples: ['2014-03-01T22:58:28.143'],
              }),
              quantity: Schema.Number.check(Schema.isInt())
                .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
                .annotate({
                  description:
                    'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                  jsonSchemaExamples: [1],
                }),
              requestIndex: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Position of this item in the original array (request).',
                jsonSchemaExamples: [0],
              }),
              seller: Schema.String.annotate({
                description:
                  'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
                jsonSchemaExamples: ['1'],
              }),
              unitMultiplier: Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU unit multiplier. The default value is 1.',
                jsonSchemaExamples: [1],
              }),
            }).annotate({ description: 'Contains the data about each SKU in the cart.' }),
          ).annotate({
            description: 'Contains the data about each SKU in the cart.',
            jsonSchemaExamples: [
              [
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
            ],
          }),
          logisticsInfo: Schema.Array(
            Schema.Struct({
              deliveryChannels: Schema.Array(
                Schema.Struct({
                  id: Schema.String.annotate({
                    description:
                      'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                    jsonSchemaExamples: ['pickup-in-point'],
                  }),
                  stockBalance: Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Stock balance for the channel type selected in the previous field.',
                    jsonSchemaExamples: [20],
                  }),
                }).annotate({
                  description: 'Object containing ID and stockbalance of each delivery channel.',
                  jsonSchemaExamples: [{ id: 'delivery', stockBalance: 179 }],
                }),
              ).annotate({
                description: 'Array contains the stock balance for each channel.',
                jsonSchemaExamples: [
                  [
                    { id: 'delivery', stockBalance: 179 },
                    { id: 'pickup-in-point', stockBalance: 20 },
                  ],
                ],
              }),
              itemIndex: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
                jsonSchemaExamples: [0],
              }),
              quantity: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                jsonSchemaExamples: [1],
              }),
              shipsTo: Schema.Array(
                Schema.String.annotate({
                  description: 'Array of country codes',
                  jsonSchemaExamples: ['BRA'],
                }),
              ).annotate({
                description: 'ISO 3-digit code of the countries to where the SKU is delivered.',
                jsonSchemaExamples: [['BRA', 'BOL']],
              }),
              slas: Schema.Array(
                Schema.Struct({
                  availableDeliveryWindows: Schema.Array(
                    Schema.Struct({
                      endDateUtc: Schema.String.annotate({
                        description: 'End date of the delivery window.',
                        jsonSchemaExamples: ['2013-02-04T13:00:00+00:00'],
                      }),
                      price: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Extra price for scheduled delivery. The last two digits are the cents.',
                        jsonSchemaExamples: [0],
                      }),
                      startDateUtc: Schema.String.annotate({
                        description: 'Start date of the delivery window.',
                        jsonSchemaExamples: ['2013-02-04T08:00:00+00:00'],
                      }),
                    }).annotate({
                      description: 'Object with delivery windows information.',
                      jsonSchemaExamples: [
                        {
                          endDateUtc: '2013-02-04T13:00:00+00:00',
                          price: 0,
                          startDateUtc: '2013-02-04T08:00:00+00:00',
                        },
                      ],
                    }),
                  ).annotate({
                    description: 'Contains the delivery windows available for the SLA.',
                    jsonSchemaExamples: [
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
                  deliveryChannel: Schema.String.annotate({
                    description:
                      'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                    jsonSchemaExamples: ['pickup-in-point'],
                  }),
                  id: Schema.String.annotate({
                    description: 'Identifier of the delivery method.',
                    jsonSchemaExamples: ['Curbside pickup'],
                  }),
                  name: Schema.String.annotate({
                    description: 'Name of the delivery method.',
                    jsonSchemaExamples: ['Curbside pickup'],
                  }),
                  pickupStoreInfo: Schema.NullOr(
                    Schema.Struct({
                      additionalInfo: Schema.String.annotate({
                        description: 'Description or extra information about the pickup point.',
                        jsonSchemaExamples: ['Pick up your order at the cashier.'],
                      }),
                      address: Schema.Struct({
                        addressId: Schema.String.annotate({
                          description: 'Identifies the pickup point.',
                          jsonSchemaExamples: ['548304ed-dd40-4416-b12b-4b32bfa7b1e0'],
                        }),
                        addressType: Schema.String.annotate({
                          description: 'The possible value is pickup.',
                          jsonSchemaExamples: ['pickup'],
                        }),
                        city: Schema.String.annotate({
                          description: "Pickup point's city.",
                          jsonSchemaExamples: ['Rio de Janeiro'],
                        }),
                        complement: Schema.String.annotate({
                          description: 'Complement of the pickup point address.',
                          jsonSchemaExamples: ['2nd floor'],
                        }),
                        country: Schema.String.annotate({
                          description:
                            '3-digit ISO code of the country where the pickup point is located.',
                          jsonSchemaExamples: ['BRA'],
                        }),
                        geoCoordinates: Schema.Array(
                          Schema.Number.annotate({
                            description: 'Contains the geographic coordinates of the pickup point.',
                            jsonSchemaExamples: [25.401705],
                          }),
                        ).annotate({
                          description: 'Contains the geographic coordinates of the pickup point.',
                          jsonSchemaExamples: [[-49.334934, 25.401705]],
                        }),
                        neighborhood: Schema.String.annotate({
                          description: 'Neighborhood where the pickup point is located.',
                          jsonSchemaExamples: ['Botafogo'],
                        }),
                        number: Schema.String.annotate({
                          description: 'Address number of the pickup point.',
                          jsonSchemaExamples: ['100'],
                        }),
                        postalCode: Schema.String.annotate({
                          description:
                            'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                          jsonSchemaExamples: ['82320-040'],
                        }),
                        receiverName: Schema.NullOr(Schema.String).annotate({
                          description:
                            'Name of the person who will receive the product. May be sent as `null`.',
                          jsonSchemaExamples: ['Juliana'],
                        }),
                        reference: Schema.NullOr(Schema.String).annotate({
                          description: 'A reference for the pickup point address. ',
                          jsonSchemaExamples: ['Right next to the Unicorn statue.'],
                        }),
                        state: Schema.String.annotate({
                          description: "Pickup point's state.",
                          jsonSchemaExamples: ['RJ'],
                        }),
                        street: Schema.String.annotate({
                          description: 'Street where the pickup point is located.',
                          jsonSchemaExamples: ['Rua Praia de Botafogo'],
                        }),
                      }).annotate({
                        description: 'Address data of the pickup point.',
                        jsonSchemaExamples: [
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
                      friendlyName: Schema.String.annotate({
                        description: 'Friendly name of the pickup point.',
                        jsonSchemaExamples: ['Store ABC'],
                      }),
                      isPickupStore: Schema.Boolean.annotate({
                        description: '`true` if it is a pickup point.',
                        jsonSchemaExamples: [true],
                      }),
                    }),
                  ).annotate({
                    description:
                      'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                    jsonSchemaExamples: [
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
                  price: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Delivery price. The two last digits are the cents.',
                    jsonSchemaExamples: [846],
                  }),
                  shippingEstimate: Schema.String.annotate({
                    description:
                      'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                    jsonSchemaExamples: ['19bd'],
                  }),
                }).annotate({
                  description: 'Object with delivery methods information.',
                  jsonSchemaExamples: [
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
              ).annotate({
                description: 'Contains the available delivery methods.',
                jsonSchemaExamples: [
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
              stockBalance: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Stock balance of the SKU.',
                jsonSchemaExamples: [199],
              }),
            }).annotate({
              description: 'An explanation about the purpose of this instance.',
              jsonSchemaExamples: [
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
          ).annotate({
            description:
              'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
            jsonSchemaExamples: [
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
          postalCode: Schema.String.annotate({
            description:
              'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            jsonSchemaExamples: ['80250000'],
          }),
        }).annotate({
          description: 'Expected response body of fulfillment simulation',
          jsonSchemaExamples: [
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['https://marketplaceexample.externalseller.com'],
          }),
          clientProfileData: Schema.Struct({
            corporateDocument: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Corporate document, if the customer is a legal entity.',
                jsonSchemaExamples: ['12345678000100'],
              }),
            ),
            corporateName: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Company name, if the customer is a legal entity.',
                jsonSchemaExamples: ['company-name'],
              }),
            ),
            corporatePhone: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Corporate phone number, if the customer is a legal entity.',
                jsonSchemaExamples: ['+551100988887777'],
              }),
            ),
            document: Schema.String.annotate({
              description: 'Document number informed by the customer.',
              jsonSchemaExamples: ['123456789'],
            }),
            documentType: Schema.String.annotate({
              description: 'Type of the document informed by the customer.',
              jsonSchemaExamples: ['cpf'],
            }),
            email: Schema.String.annotate({
              description: "Customer's email address.",
              jsonSchemaExamples: ['customer@examplemail.com'],
            }),
            firstName: Schema.String.annotate({
              description: "Customer's first name.",
              jsonSchemaExamples: ['first-name'],
            }),
            isCorporate: Schema.NullOr(Schema.Boolean)
              .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
              .annotate({ description: '`true` if the customer is a legal entity.' }),
            lastName: Schema.String.annotate({
              description: "Customer's last name.",
              jsonSchemaExamples: ['last-name'],
            }),
            phone: Schema.optionalKey(
              Schema.String.annotate({
                description: "Customer's phone number.",
                jsonSchemaExamples: ['+55110988887777'],
              }),
            ),
            stateInscription: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'State inscription, if the customer is a legal entity.',
                jsonSchemaExamples: ['12345678'],
              }),
            ),
            tradeName: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Trade name, if the customer is a legal entity.',
                jsonSchemaExamples: ['trade-name'],
              }),
            ),
          }).annotate({ description: "Customer's profile information." }),
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                attachments: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'Array containing information on attachments.',
                  }),
                ),
                bundleItems: Schema.optionalKey(
                  Schema.Array(BundleItemsItemSchema).annotate({
                    description:
                      'Information on services sold along with the SKU. Example: a gift package.',
                  }),
                ),
                commission: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Comission.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                freightCommission: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Freight comission.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'SKU ID.',
                    jsonSchemaExamples: ['123456789abc'],
                  }),
                ),
                isGift: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: '`true` if the item is a gift.' }),
                ),
                itemsAttachment: Schema.optionalKey(
                  Schema.Array(ItemAttachmentSchema).annotate({
                    description: 'Attachments sold with the SKU.',
                  }),
                ),
                measurementUnit: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'SKU measurement unit.',
                    jsonSchemaExamples: ['g'],
                  }),
                ),
                price: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
                    jsonSchemaExamples: [2499],
                  }),
                ),
                priceTags: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      identifier: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Price tag identifier.',
                          jsonSchemaExamples: ['1234abc-5678b-1234c'],
                        }),
                      ),
                      isPercentual: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: '`true` if price tag value is applied through a percentage.',
                          jsonSchemaExamples: [false],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Price tag name.',
                          jsonSchemaExamples: ['discount@name-1234abc-5678b-1234c'],
                        }),
                      ),
                      rawValue: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price tag value.',
                          jsonSchemaExamples: [-12],
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price tag raw value.',
                          jsonSchemaExamples: [-1200],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                  }),
                ),
                quantity: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Quantity of the item.',
                    jsonSchemaExamples: [1],
                  }),
                ),
                seller: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'ID of the seller registered in VTEX.',
                    jsonSchemaExamples: ['seller-example'],
                  }),
                ),
                unitMultiplier: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'SKU unit multiplier.',
                    jsonSchemaExamples: [1],
                  }),
                ),
              }),
            ).annotate({
              description: 'Array of objects containing data about each SKU in the cart.',
            }),
          ),
          marketingData: Schema.optionalKey(
            Schema.Struct({
              utmCampaign: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'UTM campaign',
                  jsonSchemaExamples: ['Black friday'],
                }),
              ),
              utmMedium: Schema.optionalKey(
                Schema.String.annotate({ description: 'UTM medium.', jsonSchemaExamples: ['CPC'] }),
              ),
              utmSource: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'UTM source.',
                  jsonSchemaExamples: ['Facebook'],
                }),
              ),
              utmiCampaign: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'utmi_campaign (internal utm)',
                  jsonSchemaExamples: ['utmi_campaign-exmaple'],
                }),
              ),
              utmiPage: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'utmi_page (internal utm)',
                  jsonSchemaExamples: ['utmi_page-example'],
                }),
              ),
              utmiPart: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'utmi_part (internal utm)',
                  jsonSchemaExamples: ['utmi_part-exmaple'],
                }),
              ),
            }).annotate({
              description:
                'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
            }),
          ),
          marketplaceOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifies the order in the marketplace.',
              jsonSchemaExamples: ['1138342255777-01'],
            }),
          ),
          marketplacePaymentValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
              jsonSchemaExamples: [2499],
            }),
          ),
          marketplaceServicesEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
              jsonSchemaExamples: ['https://marketplaceservicesendpoint.myvtex.com/'],
            }),
          ),
          openTextField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
              jsonSchemaExamples: ['open-text-example'],
            }),
          ),
          paymentData: Schema.NullOr(Schema.Struct({}))
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
            }),
          shippingData: Schema.optionalKey(
            Schema.Struct({
              address: Schema.optionalKey(
                Schema.Struct({
                  addressId: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Address ID.',
                      jsonSchemaExamples: ['Home'],
                    }),
                  ),
                  addressType: Schema.String.annotate({
                    description:
                      'Type of address. For example, `Residential` or `Pickup`, among others.',
                    jsonSchemaExamples: ['residential'],
                  }),
                  city: Schema.String.annotate({
                    description: 'City of the shipping address.',
                    jsonSchemaExamples: ['Rio de Janeiro'],
                  }),
                  complement: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Complement to the shipping address in case it applies.',
                      jsonSchemaExamples: ['3rd floor'],
                    }),
                  ),
                  country: Schema.String.annotate({
                    description: 'Three letter ISO code of the country of the shipping address.',
                    jsonSchemaExamples: ['BRA'],
                  }),
                  geoCoordinates: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.annotate({ jsonSchemaExamples: ['00.00000'] }),
                    ).annotate({
                      description:
                        'Array with two strings with geocoordinates, first latitude, then longitude.',
                    }),
                  ),
                  neighborhood: Schema.String.annotate({
                    description: 'Neighborhood of the shipping address.',
                    jsonSchemaExamples: ['Botafogo'],
                  }),
                  number: Schema.String.annotate({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                    jsonSchemaExamples: ['300'],
                  }),
                  postalCode: Schema.String.annotate({
                    description: 'Postal Code.',
                    jsonSchemaExamples: ['12345-000'],
                  }),
                  receiverName: Schema.String.annotate({
                    description: 'Name of the person who is going to receive the order.',
                    jsonSchemaExamples: ['receiver-name'],
                  }),
                  reference: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                      jsonSchemaExamples: ['Grey building'],
                    }),
                  ),
                  state: Schema.String.annotate({
                    description: 'State of the shipping address.',
                    jsonSchemaExamples: ['Rio de Janeiro'],
                  }),
                  street: Schema.String.annotate({
                    description: 'Street of the shipping address.',
                    jsonSchemaExamples: ['Praia de Botafogo'],
                  }),
                }).annotate({ description: 'Shipping address.' }),
              ),
              logisticsInfo: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    deliveryWindow: Schema.optionalKey(
                      Schema.Struct({
                        endDateUtc: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Scheduled delivery window end date in UTC.',
                            jsonSchemaExamples: ['2016-04-20T12:00:00+00:00'],
                          }),
                        ),
                        listPrice: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Scheduled delivery window list price.',
                            jsonSchemaExamples: [10],
                          }),
                        ),
                        startDateUtc: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Scheduled delivery window start date in UTC.',
                            jsonSchemaExamples: ['2016-04-20T08:00:00+00:00'],
                          }),
                        ),
                      }).annotate({
                        description:
                          'Scheduled delivery window information, in case it applies to the item.',
                      }),
                    ),
                    itemIndex: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Index of the item in the `items` array, starting from 0.',
                      jsonSchemaExamples: [0],
                    }),
                    lockTTL: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Logistics reservation waiting time.',
                        jsonSchemaExamples: ['8d'],
                      }),
                    ),
                    price: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                      jsonSchemaExamples: [1099],
                    }),
                    selectedSla: Schema.String.annotate({
                      description: 'Selected shipping option',
                      jsonSchemaExamples: ['Express'],
                    }),
                    shippingEstimate: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Estimated time until delivery for the item.',
                        jsonSchemaExamples: ['7d'],
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Array of objects containing logistics information of each item.',
                }),
              ),
              updateStatus: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                  jsonSchemaExamples: ['updated'],
                }),
              ),
            }).annotate({ description: 'Shipping information.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrdersOrderIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceexample.externalseller.com'],
          }),
          orderId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1138342255777-01')),
          ),
          marketplaceOrderId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1138342255777-01')),
          ).annotate({
            description:
              'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrdersSellerOrderIdFulfill: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fulfillmentEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['https://marketplaceexample.externalseller.com'],
          }),
          sellerOrderId: Schema.String.annotate({ jsonSchemaExamples: ['00-1268540501456-01'] }),
          marketplaceOrderId: Schema.String.annotate({
            description:
              'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
            jsonSchemaExamples: ['1138342255777-01'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceServicesEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
          reason: Schema.String.annotate({
            description: "Insert here the reason for the order's cancellation.",
            jsonSchemaExamples: ['Product is unavailable'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceServicesEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
          courier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Courier, if available on invoice.',
              jsonSchemaExamples: ['courier-example'],
            }),
          ),
          invoiceNumber: Schema.String.annotate({
            description: 'Invoice number',
            jsonSchemaExamples: ['NFe-00002'],
          }),
          invoiceValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Invoice value.',
              jsonSchemaExamples: [6000],
            }),
          ),
          issuanceDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Issuance date.',
              jsonSchemaExamples: ['2021-05-21T10:00:00'],
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['6'] }),
              price: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Price of the item.',
                jsonSchemaExamples: [5500],
              }),
              quantity: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Quantity of items of the SKU in the cart.',
                jsonSchemaExamples: [1],
              }),
            }).annotate({ description: '' }),
          ).annotate({ description: 'Array containing the order items.' }),
          trackingNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tracking number.',
              jsonSchemaExamples: ['12345678abc'],
            }),
          ),
          trackingUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tracking URL.',
              jsonSchemaExamples: ['https://courier-example.com/tracking'],
            }),
          ),
          type: Schema.String.annotate({
            description:
              'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
            jsonSchemaExamples: ['Output'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceServicesEndpoint: Schema.String.annotate({
            jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
          }),
          marketplaceOrderId: Schema.String.annotate({ jsonSchemaExamples: ['1138342255777-01'] }),
          invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['NFe-00002'] }),
          courier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Courier.',
              jsonSchemaExamples: ['courier-example'],
            }),
          ),
          dispatchedDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date of order dispatch.',
              jsonSchemaExamples: ['2021-06-09'],
            }),
          ),
          trackingNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tracking number.',
              jsonSchemaExamples: ['12345678abc'],
            }),
          ),
          trackingUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tracking URL.',
              jsonSchemaExamples: ['https://courier-example.com/tracking'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTracking:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            marketplaceServicesEndpoint: Schema.String.annotate({
              jsonSchemaExamples: ['marketplaceservicesendpoint.myvtex.com'],
            }),
            marketplaceOrderId: Schema.String.annotate({
              jsonSchemaExamples: ['1138342255777-01'],
            }),
            invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['NFe-00002'] }),
            events: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  city: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'City where the event ocurred.',
                      jsonSchemaExamples: ['Rio de Janeiro'],
                    }),
                  ),
                  date: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Date when event ocurred.',
                      jsonSchemaExamples: ['2021-03-16'],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Description of the event.',
                      jsonSchemaExamples: ['Order delivered.'],
                    }),
                  ),
                  state: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'State where the event ocurred.',
                      jsonSchemaExamples: ['Rio de Janeiro'],
                    }),
                  ),
                }),
              ).annotate({
                description: 'Array containing information on each tracking event received.',
              }),
            ),
            isDelivered: Schema.Boolean.annotate({
              description: 'Indicates if order has been delivered. `false` if it is in transit.',
              jsonSchemaExamples: [true],
            }),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
