import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        an: v.optional(v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] }))),
        accountName: v.optional(v.string(), 'apiexamples'),
        affiliateId: v.pipe(v.string(), v.metadata({ examples: ['MKP'] })),
        allowFranchises: v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating whether franchise accounts linked to the main seller should be considered. That is, if the order delivery pickup/SLA can belong to a [franchise account](https://help.vtex.com/en/tutorial/what-is-a-franchise-account--kWQC6RkFSCUFGgY5gSjdl), for example. This field is optional and defaults to `false`.',
          ),
          v.metadata({ examples: [false] }),
        ),
        clientProfileData: ClientProfileDataSchema,
        connectorEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field accepts query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
            ),
            v.metadata({ examples: ['https://{{externalconnector.com}}/api/vtex'] }),
          ),
        ),
        connectorName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
            ),
            v.metadata({ examples: ['connectorName'] }),
          ),
        ),
        customData: v.optional(CustomDataSchema),
        invoiceData: InvoiceDataSchema,
        items: v.array(ItemSchema),
        marketplaceOrderId: v.pipe(
          v.string(),
          v.description("String that indicates the order's ID in the marketplace."),
          v.metadata({ examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'] }),
        ),
        marketplaceOrderStatus: v.pipe(
          v.string(),
          v.description(
            'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance it’s status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`',
          ),
          v.metadata({ examples: ['new'] }),
        ),
        marketplacePaymentValue: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Integer that indicates the order’s total value, which the marketplace will pay to the seller. It’s important to note that this value should include interest, if that’s the case. If the value is `USD110.50`, convert it to the format → `11050`.',
          ),
          v.metadata({ examples: [11050] }),
        ),
        pickupAccountName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'String that indicates the name of the account responsible for the order’s pickup point. It is only required for pickup-in-point orders from franchise accounts, when franchise accounts `allowFranchises` is `true` and the order in question has a `pickup-in-point` delivery type. It is optional otherwise.',
            ),
            v.metadata({ examples: ['accountName'] }),
          ),
        ),
        shippingData: ShippingDataSchema,
      }),
    )
    .output(DeliverybysellerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatus: t.procedure
    .input(
      v.object({
        an: v.optional(v.pipe(v.string(), v.metadata({ examples: ['apiexamples'] }))),
        accountName: v.optional(v.string(), 'apiexamples'),
        connectorEndpoint: v.pipe(
          v.string(),
          v.description(
            "String with the connector's base endpoint that will receive notifications about the orders processing results, as well as status updates from VTEX OMS. This field does not accept query strings. You can use the models below:  \n\n- `https://{{externalconnector}}.com`  \n\n- `https://{{externalconnector.com}}/api/vtex` if you additionaly want to send a relative URL with the endpoint. \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.",
          ),
          v.metadata({ examples: ['https://{{externalconnector.com}}/api/vtex'] }),
        ),
        connectorName: v.pipe(
          v.string(),
          v.description(
            'String with the identifier code of the connector responsible for the order.  \n\nThis field is optional if the connector uses the [App Template](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-app-template) and authenticates on our request via `VtexIdclientAutCookie`.  \n\nIt is required if the connector is native or does not use the App Template.',
          ),
          v.metadata({ examples: ['connectorName'] }),
        ),
        marketplaceOrderId: v.pipe(
          v.string(),
          v.description("String that indicates the order's ID in the marketplace."),
          v.metadata({ examples: ['7e62fcd3-827b-400d-be8a-f050a79c4976'] }),
        ),
        marketplaceOrderStatus: v.pipe(
          v.string(),
          v.description(
            'Required field including a string with the order’s status in the marketplace. If you send an order with the status APPROVED to integrate, our service will automatically try to advance its status in VTEX after integrating it. This field accepts the following values:  \n\n- `new`  \n\n- `approved`.',
          ),
          v.metadata({ examples: ['new'] }),
        ),
      }),
    )
    .output(ApproveorderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrders: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        sc: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        affiliateId: v.pipe(v.string(), v.metadata({ examples: ['MKP'] })),
        clientProfileData: v.pipe(
          v.object({
            corporateDocument: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('Corporate document, if the customer is a legal entity.'),
                v.metadata({ examples: ['12345678000100'] }),
              ),
            ),
            corporateName: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('Company name, if the customer is a legal entity.'),
                v.metadata({ examples: ['company-name'] }),
              ),
            ),
            corporatePhone: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('Corporate phone number, if the customer is a legal entity.'),
                v.metadata({ examples: ['+551100988887777'] }),
              ),
            ),
            document: v.pipe(
              v.string(),
              v.description(
                'Document informed by the customer. Validation depends on the country.',
              ),
              v.metadata({ examples: ['123456789'] }),
            ),
            documentType: v.pipe(
              v.string(),
              v.description('Type of the document informed by the customer.'),
              v.metadata({ examples: ['cpf'] }),
            ),
            email: v.pipe(
              v.string(),
              v.description("Customer's email address."),
              v.metadata({ examples: ['customer@examplemail.com'] }),
            ),
            firstName: v.pipe(
              v.string(),
              v.description("Customer's first name."),
              v.metadata({ examples: ['first-name'] }),
            ),
            isCorporate: v.optional(
              v.pipe(
                v.nullable(v.boolean()),
                v.description('`true` if the customer is a legal entity.'),
                v.metadata({ examples: [false] }),
              ),
            ),
            lastName: v.pipe(
              v.string(),
              v.description("Customer's last name."),
              v.metadata({ examples: ['last-name'] }),
            ),
            phone: v.optional(
              v.pipe(
                v.string(),
                v.description("Customer's phone number."),
                v.metadata({ examples: ['+55110988887777'] }),
              ),
            ),
            stateInscription: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('State inscription, if the customer is a legal entity.'),
                v.metadata({ examples: ['12345678'] }),
              ),
            ),
            tradeName: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('Trade name, if the customer is a legal entity.'),
                v.metadata({ examples: ['trade-name'] }),
              ),
            ),
          }),
          v.description("Customer's profile information."),
        ),
        isCreatedAsync: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether an order is created. It must be `true` if an order is being placed with [Price divergence](https://help.vtex.com/en/tutorial/price-divergence-rule--6RlFLhD1rIRRshl83KnCjW#), otherwise the request will not work.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        items: v.pipe(
          v.array(
            v.pipe(
              v.object({
                attachments: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description('Array containing information on attachments.'),
                  ),
                ),
                bundleItems: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Service identifier.'),
                            v.metadata({ examples: [1034] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Service name.'),
                            v.metadata({ examples: ['name-example'] }),
                          ),
                          price: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Service price. The last two digits are the cents.'),
                            v.metadata({ examples: [199] }),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description('Service type.'),
                            v.metadata({ examples: ['type-example'] }),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'Information on services sold along with the SKU. Example: a gift package.',
                    ),
                  ),
                ),
                commission: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Comission.'),
                    v.metadata({ examples: [10] }),
                  ),
                ),
                freightCommission: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Freight comission'),
                    v.metadata({ examples: [10] }),
                  ),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The SKU ID.'),
                  v.metadata({ examples: ['123'] }),
                ),
                isGift: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Indicates whether the order is a gift.'),
                ),
                itemAttachment: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        content: v.pipe(
                          v.string(),
                          v.description(
                            'Content referring to the customization requested by the customer.',
                          ),
                          v.metadata({ examples: ['content-example'] }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Attachment name.'),
                          v.metadata({ examples: ['name-example'] }),
                        ),
                      }),
                    ),
                    v.description('Item attachment.'),
                  ),
                ),
                measurementUnit: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('SKU measurement unit.'),
                    v.metadata({ examples: ['g'] }),
                  ),
                ),
                price: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Item price within the context of the order without separating cents. For example, $24.99 is represented `2499`.',
                    ),
                    v.metadata({ examples: [2499] }),
                  ),
                ),
                priceTags: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        identifier: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Price tag identifier.'),
                            v.metadata({ examples: ['1234abc-5678b-1234c'] }),
                          ),
                        ),
                        isPercentual: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            '`true` if price tag value is applied through a percentage.',
                          ),
                        ),
                        name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Price tag name.'),
                            v.metadata({ examples: ['discount@name-1234abc-5678b-1234c'] }),
                          ),
                        ),
                        rawValue: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Price tag value.'),
                            v.metadata({ examples: [-12] }),
                          ),
                        ),
                        value: v.optional(
                          v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Price tag raw value.'),
                            v.metadata({ examples: [-1200] }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                    ),
                  ),
                ),
                quantity: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'The quantity of items of this specific SKU in the cart to be simulated.',
                  ),
                  v.metadata({ examples: [1] }),
                ),
                seller: v.pipe(
                  v.string(),
                  v.description(
                    'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                  ),
                  v.metadata({ examples: ['1'] }),
                ),
                unitMultiplier: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('SKU unit multiplier.'),
                    v.metadata({ examples: [1] }),
                  ),
                ),
              }),
              v.metadata({ examples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
            ),
          ),
          v.description("Array of objects containing information on each of the order's items."),
        ),
        marketingData: v.optional(
          v.partial(
            v.object({
              utmCampaign: v.pipe(
                v.string(),
                v.description('UTM campaign'),
                v.metadata({ examples: ['Black friday'] }),
              ),
              utmMedium: v.pipe(
                v.string(),
                v.description('UTM medium.'),
                v.metadata({ examples: ['CPC'] }),
              ),
              utmSource: v.pipe(
                v.string(),
                v.description('UTM source.'),
                v.metadata({ examples: ['Facebook'] }),
              ),
              utmiCampaign: v.pipe(
                v.string(),
                v.description('utmi_campaign (internal utm)'),
                v.metadata({ examples: ['utmi_campaign-exmaple'] }),
              ),
              utmiPage: v.pipe(
                v.string(),
                v.description('utmi_page (internal utm)'),
                v.metadata({ examples: ['utmi_page-example'] }),
              ),
              utmiPart: v.pipe(
                v.string(),
                v.description('utmi_part (internal utm)'),
                v.metadata({ examples: ['utmi_part-exmaple'] }),
              ),
            }),
          ),
        ),
        marketplaceOrderId: v.pipe(
          v.string(),
          v.description('ID of the order in the marketplace.'),
          v.metadata({ examples: ['123456789'] }),
        ),
        marketplacePaymentValue: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Value of the payment made to the marketplace.'),
          v.metadata({ examples: [100] }),
        ),
        marketplaceServicesEndpoint: v.pipe(
          v.string(),
          v.description(
            'Endpoint provided by the marketplace for post purchase communication. Should be an URL, containing protocol, host, path and query string (in case it applies).',
          ),
          v.metadata({ examples: ['https://exampleseller.marketplaceservices.com'] }),
        ),
        openTextField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
            ),
            v.metadata({ examples: ['open-text-example'] }),
          ),
        ),
        paymentData: v.pipe(
          v.optional(v.nullable(v.object({})), null),
          v.description(
            'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
          ),
        ),
        shippingData: v.pipe(
          v.partial(
            v.object({
              address: v.pipe(
                v.object({
                  addressId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Address ID.'),
                      v.metadata({ examples: ['Home'] }),
                    ),
                  ),
                  addressType: v.pipe(
                    v.string(),
                    v.description(
                      'Type of address. For example, `Residential` or `Pickup`, among others.',
                    ),
                    v.metadata({ examples: ['residential'] }),
                  ),
                  city: v.pipe(
                    v.string(),
                    v.description('City of the shipping address.'),
                    v.metadata({ examples: ['Rio de Janeiro'] }),
                  ),
                  complement: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Complement to the shipping address in case it applies.'),
                      v.metadata({ examples: ['3rd floor'] }),
                    ),
                  ),
                  country: v.pipe(
                    v.string(),
                    v.description('Three letter ISO code of the country of the shipping address.'),
                    v.metadata({ examples: ['BRA'] }),
                  ),
                  geoCoordinates: v.optional(
                    v.pipe(
                      v.array(v.pipe(v.string(), v.metadata({ examples: ['00.00000'] }))),
                      v.description(
                        'Array with two strings with geocoordinates, first latitude, then longitude.',
                      ),
                    ),
                  ),
                  neighborhood: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Neighborhood of the shipping address.'),
                      v.metadata({ examples: ['Botafogo'] }),
                    ),
                  ),
                  number: v.pipe(
                    v.string(),
                    v.description(
                      'Number of the building, house or apartment in the shipping address.',
                    ),
                    v.metadata({ examples: ['300'] }),
                  ),
                  postalCode: v.pipe(
                    v.string(),
                    v.description('Postal Code. Validation depends on the country.'),
                    v.metadata({ examples: ['12345000'] }),
                  ),
                  receiverName: v.pipe(
                    v.string(),
                    v.description('Name of the person who is going to receive the order.'),
                    v.metadata({ examples: ['receiver-name'] }),
                  ),
                  reference: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                      ),
                      v.metadata({ examples: ['Grey building'] }),
                    ),
                  ),
                  state: v.pipe(
                    v.string(),
                    v.description('State of the shipping address.'),
                    v.metadata({ examples: ['Rio de Janeiro'] }),
                  ),
                  street: v.pipe(
                    v.string(),
                    v.description('Street of the shipping address.'),
                    v.metadata({ examples: ['Praia de Botafogo'] }),
                  ),
                }),
                v.description('Shipping address.'),
              ),
              logisticsInfo: v.pipe(
                v.array(
                  v.object({
                    deliveryWindow: v.optional(
                      v.pipe(
                        v.object({
                          endDateUtc: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Delivery window ending day and time in UTC.'),
                              v.metadata({ examples: ['2021-07-13T23:59:59+00:00'] }),
                            ),
                          ),
                          lisPrice: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 0),
                            v.description('Delivery window list price.'),
                          ),
                          price: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 0),
                            v.description('Delivery window price.'),
                          ),
                          startDateUtc: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Delivery window starting day and time in UTC.'),
                              v.metadata({ examples: ['2021-07-13T00:00:00+00:00'] }),
                            ),
                          ),
                          tax: v.pipe(
                            v.optional(v.pipe(v.number(), v.integer()), 0),
                            v.description('Delivery window tax.'),
                          ),
                        }),
                        v.description(
                          'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                        ),
                      ),
                    ),
                    itemIndex: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Index of the item in the `items` array, starting from 0.'),
                      v.metadata({ examples: [0] }),
                    ),
                    lockTTL: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Logistics reservation waiting time.'),
                        v.metadata({ examples: ['8d'] }),
                      ),
                    ),
                    price: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                      ),
                      v.metadata({ examples: [1099] }),
                    ),
                    selectedSla: v.pipe(
                      v.string(),
                      v.description('Selected shipping option'),
                      v.metadata({ examples: ['Express'] }),
                    ),
                    shippingEstimate: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Estimated time until delivery for the item.'),
                        v.metadata({ examples: ['7d'] }),
                      ),
                    ),
                  }),
                ),
                v.description('Array of objects containing logistics information of each item.'),
              ),
              updateStatus: v.pipe(
                v.string(),
                v.description(
                  'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                ),
                v.metadata({ examples: ['updated'] }),
              ),
            }),
          ),
          v.description('Shipping information.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfill: t.procedure
    .input(
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
        orderId: v.optional(v.string(), 'MKP-123'),
        sc: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        affiliateId: v.pipe(v.string(), v.metadata({ examples: ['MKP'] })),
        marketplaceOrderId: v.pipe(
          v.optional(v.string(), '123'),
          v.description(
            'ID of the order in the marketplace. It is the same as the `orderId` without the `afilliateId` at the beginning. For instance, if the `orderId` is `"MKP-123"`, the `marketplaceOrderId` is `"123"`.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrderFormsSimulation: t.procedure
    .input(
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceexample.externalseller.com'] }),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ISO 3-digit code of the country where the delivery address is located.  This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            ),
            v.metadata({ examples: ['USA'] }),
          ),
        ),
        geoCoordinates: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['00.00000000'] }))),
            v.description(
              'Geographic coordinates of the delivery address. This may be used instead of the postalCode, in case the marketplace is configured to accept geolocation. Example of value: `[-22.9443504,-43.1825635]`.',
            ),
          ),
        ),
        items: v.optional(
          v.pipe(v.array(FulfillmentItemSchema), v.description('Array containing the cart items.')),
        ),
        postalCode: v.pipe(
          v.string(),
          v.description(
            'Delivery address postal code. This field is mandatory for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
          ),
          v.metadata({ examples: ['12345678'] }),
        ),
        sc: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) associated to the seller account created.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          country: v.pipe(
            v.string(),
            v.description(
              'ISO 3-digit code of the country where the delivery address is located. If you don’t want to send it, use the value null.',
            ),
            v.metadata({ examples: ['BRA'] }),
          ),
          items: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('SKU ID'),
                    v.metadata({ examples: ['2000037'] }),
                  ),
                  listPrice: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'List price. It’s the amount presented to the customer as a “previous” price that has been lowered due to a discount. Don’t separate the decimal places. The last two digits are the cents.',
                    ),
                    v.metadata({ examples: [67203] }),
                  ),
                  measurementUnit: v.pipe(
                    v.string(),
                    v.description('SKU’s measurement unit.'),
                    v.metadata({ examples: ['un'] }),
                  ),
                  merchantName: v.pipe(
                    v.string(),
                    v.description(
                      'Name of the marketplace, used to guide payments. This field should be nulled if the marketplace is responsible for processing payments. Check out our [​​Payments in VTEX marketplaces](https://help.vtex.com/en/tutorial/payments-in-vtex-marketplaces--2kYOfWCZYweJkYl18bw9yD) article to know more.',
                    ),
                    v.metadata({ examples: ['mySeller1'] }),
                  ),
                  offerings: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('Service ID.'),
                            v.metadata({ examples: ['5'] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Service name.'),
                            v.metadata({ examples: ['1 year warranty'] }),
                          ),
                          price: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Service price. The last two digits are the cents.'),
                            v.metadata({ examples: [10000] }),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description('Type of the service.'),
                            v.metadata({ examples: ['Warranty'] }),
                          ),
                        }),
                        v.description(
                          'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                        ),
                      ),
                    ),
                    v.description(
                      'Services that may be offered for this SKU. example are the assembly of a piece of furniture or warranty. In case these information are sent, the following fields are mandatory. If you don’t want to send it, use an empty array.',
                    ),
                    v.metadata({
                      examples: [
                        [{ id: '5', name: '1 year warranty', price: 10000, type: 'Warranty' }],
                      ],
                    }),
                  ),
                  price: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Actual selling price of the SKU. Don’t separate the decimal places. The last two digits are the cents.',
                    ),
                    v.metadata({ examples: [67203] }),
                  ),
                  priceTags: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Promotions applied to the SKU.'),
                        v.metadata({ examples: ['promotion 1'] }),
                      ),
                    ),
                    v.description('List with the promotions applied to the SKU.'),
                  ),
                  priceValidUntil: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Expiration date of the SKU price. Example: `2014-03-01T22:58:28.143`. In case you don’t want to send it, use the value null.',
                    ),
                    v.metadata({ examples: ['2014-03-01T22:58:28.143'] }),
                  ),
                  quantity: v.pipe(
                    v.optional(v.pipe(v.number(), v.integer()), 0),
                    v.description(
                      'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                  requestIndex: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Position of this item in the original array (request).'),
                    v.metadata({ examples: [0] }),
                  ),
                  seller: v.pipe(
                    v.string(),
                    v.description(
                      'ID of the seller as registered in VTEX. You should send the same value that came in the request.',
                    ),
                    v.metadata({ examples: ['1'] }),
                  ),
                  unitMultiplier: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('SKU unit multiplier. The default value is 1.'),
                    v.metadata({ examples: [1] }),
                  ),
                }),
                v.description('Contains the data about each SKU in the cart.'),
              ),
            ),
            v.description('Contains the data about each SKU in the cart.'),
            v.metadata({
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
          ),
          logisticsInfo: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  deliveryChannels: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Identifies the channel type whose stock balance will be informed in the next field. Possible values are: pickup-in-point for pickup point and delivery for regular delivery.',
                            ),
                            v.metadata({ examples: ['pickup-in-point'] }),
                          ),
                          stockBalance: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Stock balance for the channel type selected in the previous field.',
                            ),
                            v.metadata({ examples: [20] }),
                          ),
                        }),
                        v.description(
                          'Object containing ID and stockbalance of each delivery channel.',
                        ),
                        v.metadata({ examples: [{ id: 'delivery', stockBalance: 179 }] }),
                      ),
                    ),
                    v.description('Array contains the stock balance for each channel.'),
                    v.metadata({
                      examples: [
                        [
                          { id: 'delivery', stockBalance: 179 },
                          { id: 'pickup-in-point', stockBalance: 20 },
                        ],
                      ],
                    }),
                  ),
                  itemIndex: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Position of this item in the original array, i.e., in the array that came with the request. This index is what identifies which SKU you are referring to for each object inside the logisticsInfo.',
                    ),
                    v.metadata({ examples: [0] }),
                  ),
                  quantity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Quantity of the item. The seller should send the quantity that was indicated in the request, or the maximum quantity possible.',
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                  shipsTo: v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.description('Array of country codes'),
                        v.metadata({ examples: ['BRA'] }),
                      ),
                    ),
                    v.description(
                      'ISO 3-digit code of the countries to where the SKU is delivered.',
                    ),
                    v.metadata({ examples: [['BRA', 'BOL']] }),
                  ),
                  slas: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          availableDeliveryWindows: v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  endDateUtc: v.pipe(
                                    v.string(),
                                    v.description('End date of the delivery window.'),
                                    v.metadata({ examples: ['2013-02-04T13:00:00+00:00'] }),
                                  ),
                                  price: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Extra price for scheduled delivery. The last two digits are the cents.',
                                    ),
                                    v.metadata({ examples: [0] }),
                                  ),
                                  startDateUtc: v.pipe(
                                    v.string(),
                                    v.description('Start date of the delivery window.'),
                                    v.metadata({ examples: ['2013-02-04T08:00:00+00:00'] }),
                                  ),
                                }),
                                v.description('Object with delivery windows information.'),
                                v.metadata({
                                  examples: [
                                    {
                                      endDateUtc: '2013-02-04T13:00:00+00:00',
                                      price: 0,
                                      startDateUtc: '2013-02-04T08:00:00+00:00',
                                    },
                                  ],
                                }),
                              ),
                            ),
                            v.description('Contains the delivery windows available for the SLA.'),
                            v.metadata({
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
                          ),
                          deliveryChannel: v.pipe(
                            v.string(),
                            v.description(
                              'Type of delivery channel. The values that are possible are: `pickup-in-point` for pickup point and `delivery` for regular delivery.',
                            ),
                            v.metadata({ examples: ['pickup-in-point'] }),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description('Identifier of the delivery method.'),
                            v.metadata({ examples: ['Curbside pickup'] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Name of the delivery method.'),
                            v.metadata({ examples: ['Curbside pickup'] }),
                          ),
                          pickupStoreInfo: v.pipe(
                            v.nullable(
                              v.object({
                                additionalInfo: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Description or extra information about the pickup point.',
                                  ),
                                  v.metadata({ examples: ['Pick up your order at the cashier.'] }),
                                ),
                                address: v.pipe(
                                  v.object({
                                    addressId: v.pipe(
                                      v.string(),
                                      v.description('Identifies the pickup point.'),
                                      v.metadata({
                                        examples: ['548304ed-dd40-4416-b12b-4b32bfa7b1e0'],
                                      }),
                                    ),
                                    addressType: v.pipe(
                                      v.string(),
                                      v.description('The possible value is pickup.'),
                                      v.metadata({ examples: ['pickup'] }),
                                    ),
                                    city: v.pipe(
                                      v.string(),
                                      v.description("Pickup point's city."),
                                      v.metadata({ examples: ['Rio de Janeiro'] }),
                                    ),
                                    complement: v.pipe(
                                      v.string(),
                                      v.description('Complement of the pickup point address.'),
                                      v.metadata({ examples: ['2nd floor'] }),
                                    ),
                                    country: v.pipe(
                                      v.string(),
                                      v.description(
                                        '3-digit ISO code of the country where the pickup point is located.',
                                      ),
                                      v.metadata({ examples: ['BRA'] }),
                                    ),
                                    geoCoordinates: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.number(),
                                          v.description(
                                            'Contains the geographic coordinates of the pickup point.',
                                          ),
                                          v.metadata({ examples: [25.401705] }),
                                        ),
                                      ),
                                      v.description(
                                        'Contains the geographic coordinates of the pickup point.',
                                      ),
                                      v.metadata({ examples: [[-49.334934, 25.401705]] }),
                                    ),
                                    neighborhood: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Neighborhood where the pickup point is located.',
                                      ),
                                      v.metadata({ examples: ['Botafogo'] }),
                                    ),
                                    number: v.pipe(
                                      v.string(),
                                      v.description('Address number of the pickup point.'),
                                      v.metadata({ examples: ['100'] }),
                                    ),
                                    postalCode: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Postal code of the pickup point. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
                                      ),
                                      v.metadata({ examples: ['82320-040'] }),
                                    ),
                                    receiverName: v.pipe(
                                      v.nullable(v.string()),
                                      v.description(
                                        'Name of the person who will receive the product. May be sent as `null`.',
                                      ),
                                      v.metadata({ examples: ['Juliana'] }),
                                    ),
                                    reference: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('A reference for the pickup point address. '),
                                      v.metadata({
                                        examples: ['Right next to the Unicorn statue.'],
                                      }),
                                    ),
                                    state: v.pipe(
                                      v.string(),
                                      v.description("Pickup point's state."),
                                      v.metadata({ examples: ['RJ'] }),
                                    ),
                                    street: v.pipe(
                                      v.string(),
                                      v.description('Street where the pickup point is located.'),
                                      v.metadata({ examples: ['Rua Praia de Botafogo'] }),
                                    ),
                                  }),
                                  v.description('Address data of the pickup point.'),
                                  v.metadata({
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
                                ),
                                friendlyName: v.pipe(
                                  v.string(),
                                  v.description('Friendly name of the pickup point.'),
                                  v.metadata({ examples: ['Store ABC'] }),
                                ),
                                isPickupStore: v.pipe(
                                  v.boolean(),
                                  v.description('`true` if it is a pickup point.'),
                                  v.metadata({ examples: [true] }),
                                ),
                              }),
                            ),
                            v.description(
                              'Contains the data about the pickup point. If you don’t want to send this, use the value `null`.',
                            ),
                            v.metadata({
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
                          ),
                          price: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Delivery price. The two last digits are the cents.'),
                            v.metadata({ examples: [846] }),
                          ),
                          shippingEstimate: v.pipe(
                            v.string(),
                            v.description(
                              'Time estimated for the delivery. Possible suffixes are `bd` for *business day* , `h` for *hours*, and `m` for *minutes*.',
                            ),
                            v.metadata({ examples: ['19bd'] }),
                          ),
                        }),
                        v.description('Object with delivery methods information.'),
                        v.metadata({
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
                      ),
                    ),
                    v.description('Contains the available delivery methods.'),
                    v.metadata({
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
                  ),
                  stockBalance: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Stock balance of the SKU.'),
                    v.metadata({ examples: [199] }),
                  ),
                }),
                v.description('An explanation about the purpose of this instance.'),
                v.metadata({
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
              ),
            ),
            v.description(
              'Array that contains the data regarding the delivery methods and stock for each item. If all products are unavailable, this field should return empty.',
            ),
            v.metadata({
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
          ),
          postalCode: v.pipe(
            v.string(),
            v.description(
              'Postal code of the delivery address. This field is mandatory, for shopping carts simulations, where both Country and Postal Code are required. This field should be sent as `null` for storefront simulations, where the information is not necessary.',
            ),
            v.metadata({ examples: ['80250000'] }),
          ),
        }),
        v.description('Expected response body of fulfillment simulation'),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrders: t.procedure
    .input(
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://marketplaceexample.externalseller.com'] }),
        ),
        clientProfileData: v.optional(
          v.pipe(
            v.object({
              corporateDocument: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('Corporate document, if the customer is a legal entity.'),
                  v.metadata({ examples: ['12345678000100'] }),
                ),
              ),
              corporateName: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('Company name, if the customer is a legal entity.'),
                  v.metadata({ examples: ['company-name'] }),
                ),
              ),
              corporatePhone: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('Corporate phone number, if the customer is a legal entity.'),
                  v.metadata({ examples: ['+551100988887777'] }),
                ),
              ),
              document: v.pipe(
                v.string(),
                v.description('Document number informed by the customer.'),
                v.metadata({ examples: ['123456789'] }),
              ),
              documentType: v.pipe(
                v.string(),
                v.description('Type of the document informed by the customer.'),
                v.metadata({ examples: ['cpf'] }),
              ),
              email: v.pipe(
                v.string(),
                v.description("Customer's email address."),
                v.metadata({ examples: ['customer@examplemail.com'] }),
              ),
              firstName: v.pipe(
                v.string(),
                v.description("Customer's first name."),
                v.metadata({ examples: ['first-name'] }),
              ),
              isCorporate: v.pipe(
                v.optional(v.nullable(v.boolean()), false),
                v.description('`true` if the customer is a legal entity.'),
              ),
              lastName: v.pipe(
                v.string(),
                v.description("Customer's last name."),
                v.metadata({ examples: ['last-name'] }),
              ),
              phone: v.optional(
                v.pipe(
                  v.string(),
                  v.description("Customer's phone number."),
                  v.metadata({ examples: ['+55110988887777'] }),
                ),
              ),
              stateInscription: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('State inscription, if the customer is a legal entity.'),
                  v.metadata({ examples: ['12345678'] }),
                ),
              ),
              tradeName: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('Trade name, if the customer is a legal entity.'),
                  v.metadata({ examples: ['trade-name'] }),
                ),
              ),
            }),
            v.description("Customer's profile information."),
          ),
        ),
        items: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  attachments: v.pipe(
                    v.array(v.any()),
                    v.description('Array containing information on attachments.'),
                  ),
                  bundleItems: v.pipe(
                    v.array(BundleItemsItemSchema),
                    v.description(
                      'Information on services sold along with the SKU. Example: a gift package.',
                    ),
                  ),
                  commission: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Comission.'),
                    v.metadata({ examples: [0] }),
                  ),
                  freightCommission: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Freight comission.'),
                    v.metadata({ examples: [0] }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('SKU ID.'),
                    v.metadata({ examples: ['123456789abc'] }),
                  ),
                  isGift: v.pipe(v.boolean(), v.description('`true` if the item is a gift.')),
                  itemsAttachment: v.pipe(
                    v.array(ItemAttachmentSchema),
                    v.description('Attachments sold with the SKU.'),
                  ),
                  measurementUnit: v.pipe(
                    v.string(),
                    v.description('SKU measurement unit.'),
                    v.metadata({ examples: ['g'] }),
                  ),
                  price: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'SKU price. The last two digits are the cents. For example, $24.99 is represented 2499.',
                    ),
                    v.metadata({ examples: [2499] }),
                  ),
                  priceTags: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          identifier: v.pipe(
                            v.string(),
                            v.description('Price tag identifier.'),
                            v.metadata({ examples: ['1234abc-5678b-1234c'] }),
                          ),
                          isPercentual: v.pipe(
                            v.boolean(),
                            v.description(
                              '`true` if price tag value is applied through a percentage.',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Price tag name.'),
                            v.metadata({ examples: ['discount@name-1234abc-5678b-1234c'] }),
                          ),
                          rawValue: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Price tag value.'),
                            v.metadata({ examples: [-12] }),
                          ),
                          value: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Price tag raw value.'),
                            v.metadata({ examples: [-1200] }),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                    ),
                  ),
                  quantity: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Quantity of the item.'),
                    v.metadata({ examples: [1] }),
                  ),
                  seller: v.pipe(
                    v.string(),
                    v.description('ID of the seller registered in VTEX.'),
                    v.metadata({ examples: ['seller-example'] }),
                  ),
                  unitMultiplier: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('SKU unit multiplier.'),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
            ),
            v.description('Array of objects containing data about each SKU in the cart.'),
          ),
        ),
        marketingData: v.optional(
          v.pipe(
            v.partial(
              v.object({
                utmCampaign: v.pipe(
                  v.string(),
                  v.description('UTM campaign'),
                  v.metadata({ examples: ['Black friday'] }),
                ),
                utmMedium: v.pipe(
                  v.string(),
                  v.description('UTM medium.'),
                  v.metadata({ examples: ['CPC'] }),
                ),
                utmSource: v.pipe(
                  v.string(),
                  v.description('UTM source.'),
                  v.metadata({ examples: ['Facebook'] }),
                ),
                utmiCampaign: v.pipe(
                  v.string(),
                  v.description('utmi_campaign (internal utm)'),
                  v.metadata({ examples: ['utmi_campaign-exmaple'] }),
                ),
                utmiPage: v.pipe(
                  v.string(),
                  v.description('utmi_page (internal utm)'),
                  v.metadata({ examples: ['utmi_page-example'] }),
                ),
                utmiPart: v.pipe(
                  v.string(),
                  v.description('utmi_part (internal utm)'),
                  v.metadata({ examples: ['utmi_part-exmaple'] }),
                ),
              }),
            ),
            v.description(
              'Marketing tracking data. If the order has no tracking data, the value will be `null`.',
            ),
          ),
        ),
        marketplaceOrderId: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifies the order in the marketplace.'),
            v.metadata({ examples: ['1138342255777-01'] }),
          ),
        ),
        marketplacePaymentValue: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Amount that the marketplace agrees to pay to the seller. The last two digits are the cents. For example, $24.99 is represented 2499.',
            ),
            v.metadata({ examples: [2499] }),
          ),
        ),
        marketplaceServicesEndpoint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Endpoint sent by VTEX to the seller, that will be used to send the invoice and tracking data to the marketplace. This endpoint will also be used in [change order in Multilevel Omnichannel Inventory](https://developers.vtex.com/docs/guides/change-orders-multilevel-omnichannel-inventory-external-marketplaces#implementators) operations in external marketplaces.',
            ),
            v.metadata({ examples: ['https://marketplaceservicesendpoint.myvtex.com/'] }),
          ),
        ),
        openTextField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `json` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
            ),
            v.metadata({ examples: ['open-text-example'] }),
          ),
        ),
        paymentData: v.pipe(
          v.optional(v.nullable(v.object({})), null),
          v.description(
            'In other contexts, this field tipically holds an object with payment information. However, since the payment is processed by the marketplace, it will be sent to the seller as `null` in this context.',
          ),
        ),
        shippingData: v.optional(
          v.pipe(
            v.partial(
              v.object({
                address: v.pipe(
                  v.object({
                    addressId: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Address ID.'),
                        v.metadata({ examples: ['Home'] }),
                      ),
                    ),
                    addressType: v.pipe(
                      v.string(),
                      v.description(
                        'Type of address. For example, `Residential` or `Pickup`, among others.',
                      ),
                      v.metadata({ examples: ['residential'] }),
                    ),
                    city: v.pipe(
                      v.string(),
                      v.description('City of the shipping address.'),
                      v.metadata({ examples: ['Rio de Janeiro'] }),
                    ),
                    complement: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Complement to the shipping address in case it applies.'),
                        v.metadata({ examples: ['3rd floor'] }),
                      ),
                    ),
                    country: v.pipe(
                      v.string(),
                      v.description(
                        'Three letter ISO code of the country of the shipping address.',
                      ),
                      v.metadata({ examples: ['BRA'] }),
                    ),
                    geoCoordinates: v.optional(
                      v.pipe(
                        v.array(v.pipe(v.string(), v.metadata({ examples: ['00.00000'] }))),
                        v.description(
                          'Array with two strings with geocoordinates, first latitude, then longitude.',
                        ),
                      ),
                    ),
                    neighborhood: v.pipe(
                      v.string(),
                      v.description('Neighborhood of the shipping address.'),
                      v.metadata({ examples: ['Botafogo'] }),
                    ),
                    number: v.pipe(
                      v.string(),
                      v.description(
                        'Number of the building, house or apartment in the shipping address.',
                      ),
                      v.metadata({ examples: ['300'] }),
                    ),
                    postalCode: v.pipe(
                      v.string(),
                      v.description('Postal Code.'),
                      v.metadata({ examples: ['12345-000'] }),
                    ),
                    receiverName: v.pipe(
                      v.string(),
                      v.description('Name of the person who is going to receive the order.'),
                      v.metadata({ examples: ['receiver-name'] }),
                    ),
                    reference: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'Complement that might help locate the shipping address more precisely in case of delivery.',
                        ),
                        v.metadata({ examples: ['Grey building'] }),
                      ),
                    ),
                    state: v.pipe(
                      v.string(),
                      v.description('State of the shipping address.'),
                      v.metadata({ examples: ['Rio de Janeiro'] }),
                    ),
                    street: v.pipe(
                      v.string(),
                      v.description('Street of the shipping address.'),
                      v.metadata({ examples: ['Praia de Botafogo'] }),
                    ),
                  }),
                  v.description('Shipping address.'),
                ),
                logisticsInfo: v.pipe(
                  v.array(
                    v.object({
                      deliveryWindow: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              endDateUtc: v.pipe(
                                v.string(),
                                v.description('Scheduled delivery window end date in UTC.'),
                                v.metadata({ examples: ['2016-04-20T12:00:00+00:00'] }),
                              ),
                              listPrice: v.pipe(
                                v.number(),
                                v.description('Scheduled delivery window list price.'),
                                v.metadata({ examples: [10] }),
                              ),
                              startDateUtc: v.pipe(
                                v.string(),
                                v.description('Scheduled delivery window start date in UTC.'),
                                v.metadata({ examples: ['2016-04-20T08:00:00+00:00'] }),
                              ),
                            }),
                          ),
                          v.description(
                            'Scheduled delivery window information, in case it applies to the item.',
                          ),
                        ),
                      ),
                      itemIndex: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Index of the item in the `items` array, starting from 0.'),
                        v.metadata({ examples: [0] }),
                      ),
                      lockTTL: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('Logistics reservation waiting time.'),
                          v.metadata({ examples: ['8d'] }),
                        ),
                      ),
                      price: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          "Shipping price for the item. Does not account for the whole order's shipping price.",
                        ),
                        v.metadata({ examples: [1099] }),
                      ),
                      selectedSla: v.pipe(
                        v.string(),
                        v.description('Selected shipping option'),
                        v.metadata({ examples: ['Express'] }),
                      ),
                      shippingEstimate: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('Estimated time until delivery for the item.'),
                          v.metadata({ examples: ['7d'] }),
                        ),
                      ),
                    }),
                  ),
                  v.description('Array of objects containing logistics information of each item.'),
                ),
                updateStatus: v.pipe(
                  v.string(),
                  v.description(
                    'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
                  ),
                  v.metadata({ examples: ['updated'] }),
                ),
              }),
            ),
            v.description('Shipping information.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrdersOrderIdCancel: t.procedure
    .input(
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceexample.externalseller.com'] }),
        ),
        orderId: v.optional(v.string(), '1138342255777-01'),
        marketplaceOrderId: v.pipe(
          v.optional(v.string(), '1138342255777-01'),
          v.description(
            'Identifies the order. The seller should use this ID to trigger the cancellation of the corresponding order.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFulfillmentEndpointPvtOrdersSellerOrderIdFulfill: t.procedure
    .input(
      v.object({
        fulfillmentEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://marketplaceexample.externalseller.com'] }),
        ),
        sellerOrderId: v.pipe(v.string(), v.metadata({ examples: ['00-1268540501456-01'] })),
        marketplaceOrderId: v.pipe(
          v.string(),
          v.description(
            'Identifies the order. The seller should use this ID to trigger the fulfillment process of the corresponding order.',
          ),
          v.metadata({ examples: ['1138342255777-01'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancel: t.procedure
    .input(
      v.object({
        marketplaceServicesEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        ),
        marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
        reason: v.pipe(
          v.string(),
          v.description("Insert here the reason for the order's cancellation."),
          v.metadata({ examples: ['Product is unavailable'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoice: t.procedure
    .input(
      v.object({
        marketplaceServicesEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        ),
        marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
        courier: v.optional(
          v.pipe(
            v.string(),
            v.description('Courier, if available on invoice.'),
            v.metadata({ examples: ['courier-example'] }),
          ),
        ),
        invoiceNumber: v.pipe(
          v.string(),
          v.description('Invoice number'),
          v.metadata({ examples: ['NFe-00002'] }),
        ),
        invoiceValue: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Invoice value.'),
            v.metadata({ examples: [6000] }),
          ),
        ),
        issuanceDate: v.optional(
          v.pipe(
            v.string(),
            v.description('Issuance date.'),
            v.metadata({ examples: ['2021-05-21T10:00:00'] }),
          ),
        ),
        items: v.pipe(
          v.array(
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('SKU ID.'), v.metadata({ examples: ['6'] })),
                price: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Price of the item.'),
                  v.metadata({ examples: [5500] }),
                ),
                quantity: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of items of the SKU in the cart.'),
                  v.metadata({ examples: [1] }),
                ),
              }),
              v.description(''),
            ),
          ),
          v.description('Array containing the order items.'),
        ),
        trackingNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('Tracking number.'),
            v.metadata({ examples: ['12345678abc'] }),
          ),
        ),
        trackingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('Tracking URL.'),
            v.metadata({ examples: ['https://courier-example.com/tracking'] }),
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'Indicates the type of the invoice. Use `"Output"` for regular orders and `"Input"` for returns.',
          ),
          v.metadata({ examples: ['Output'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumber: t.procedure
    .input(
      v.object({
        marketplaceServicesEndpoint: v.pipe(
          v.string(),
          v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
        ),
        marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
        invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['NFe-00002'] })),
        courier: v.optional(
          v.pipe(
            v.string(),
            v.description('Courier.'),
            v.metadata({ examples: ['courier-example'] }),
          ),
        ),
        dispatchedDate: v.optional(
          v.pipe(
            v.string(),
            v.description('Date of order dispatch.'),
            v.metadata({ examples: ['2021-06-09'] }),
          ),
        ),
        trackingNumber: v.optional(
          v.pipe(
            v.string(),
            v.description('Tracking number.'),
            v.metadata({ examples: ['12345678abc'] }),
          ),
        ),
        trackingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('Tracking URL.'),
            v.metadata({ examples: ['https://courier-example.com/tracking'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTracking:
    t.procedure
      .input(
        v.object({
          marketplaceServicesEndpoint: v.pipe(
            v.string(),
            v.metadata({ examples: ['marketplaceservicesendpoint.myvtex.com'] }),
          ),
          marketplaceOrderId: v.pipe(v.string(), v.metadata({ examples: ['1138342255777-01'] })),
          invoiceNumber: v.pipe(v.string(), v.metadata({ examples: ['NFe-00002'] })),
          events: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    city: v.pipe(
                      v.string(),
                      v.description('City where the event ocurred.'),
                      v.metadata({ examples: ['Rio de Janeiro'] }),
                    ),
                    date: v.pipe(
                      v.string(),
                      v.description('Date when event ocurred.'),
                      v.metadata({ examples: ['2021-03-16'] }),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.description('Description of the event.'),
                      v.metadata({ examples: ['Order delivered.'] }),
                    ),
                    state: v.pipe(
                      v.string(),
                      v.description('State where the event ocurred.'),
                      v.metadata({ examples: ['Rio de Janeiro'] }),
                    ),
                  }),
                ),
              ),
              v.description('Array containing information on each tracking event received.'),
            ),
          ),
          isDelivered: v.pipe(
            v.boolean(),
            v.description('Indicates if order has been delivered. `false` if it is in transit.'),
            v.metadata({ examples: [true] }),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
