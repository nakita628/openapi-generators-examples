import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ChangesAttachmentSchema,
  ClientProfileDataSchema,
  Item1Schema,
  ListOrdersSchema,
  MarketplaceSchema,
  PaymentDataSchema,
  RatesAndBenefitsDataSchema,
  SellerSchema,
  ShippingDataSchema,
  StorePreferencesDataSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiOrdersExtendsearchOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          f_hasInputInvoice: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          f_creationDate: Schema.String.annotate({
            description:
              'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
            jsonSchemaExamples: [
              'creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]',
            ],
          }),
          page: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of the page to be retrieved.',
            jsonSchemaExamples: [1],
          }),
          per_page: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of orders per page.',
            jsonSchemaExamples: [15],
          }),
          q: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Full-text search for the orders.',
              jsonSchemaExamples: ['Postman Test'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrdersSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersPvtDocumentOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
          reason: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          affiliateId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Three letter code identifying the marketplace where the order was placed.',
              jsonSchemaExamples: ['ABC'],
            }),
          ),
          allowCancellation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether cancelation is allowed for the order.',
            }),
          ),
          allowEdition: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether edition is allowed for the order.',
            }),
          ),
          approvedBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User that approved the order, in case of manual approval.',
              jsonSchemaExamples: ['alex@store.com'],
            }),
          ),
          authorizedDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date in which the order was authorized in UTC.',
            }),
          ),
          callCenterOperatorData: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Call center operator data.' }),
          ),
          cancelReason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reason for cancelation.',
              jsonSchemaExamples: ['Stock shortage.'],
            }),
          ),
          cancelledBy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User that canceled the order.',
              jsonSchemaExamples: ['alex@store.com'],
            }),
          ),
          changesAttachment: Schema.optionalKey(ChangesAttachmentSchema),
          clientProfileData: Schema.optionalKey(ClientProfileDataSchema),
          commercialConditionData: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Commercial condition data.' }),
          ),
          creationDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Creation date.',
              jsonSchemaExamples: ['2019-01-28T20:09:43+00:00'],
            }),
          ),
          customData: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Custom data.' }),
          ),
          emailTracked: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email tracked.',
              jsonSchemaExamples: ['clark.kent@example.com'],
            }),
          ),
          followUpEmail: Schema.optionalKey(
            Schema.String.annotate({ description: 'Follow up email.' }),
          ),
          giftRegistryData: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gift registry data.' }),
          ),
          hostname: Schema.optionalKey(Schema.String.annotate({ description: 'Host name.' })),
          invoiceData: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: "Information pertinent to the order's invoice.",
            }),
          ),
          invoicedDate: Schema.optionalKey(
            Schema.String.annotate({ description: 'Date in which the order was invoiced in UTC.' }),
          ),
          isCheckedIn: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether client is checked in.' }),
          ),
          isCompleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether order is completed.' }),
          ),
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                additionalInfo: Schema.optionalKey(
                  Schema.Struct({
                    brandId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Brand ID.' }),
                    ),
                    brandName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Brand name.' }),
                    ),
                    dimension: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Dimension.' }),
                    ),
                    offeringInfo: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Offering information.' }),
                    ),
                    offeringType: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Offering type.' }),
                    ),
                    offeringTypeId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Offering type ID.' }),
                    ),
                  }).annotate({ description: 'Additional information.' }),
                ),
                attachments: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Array containing information on attachments.',
                  }),
                ),
                availability: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Availability' }),
                ),
                bundleItems: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Service identifier.',
                        }),
                      ),
                      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
                      price: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Price in cents.',
                        }),
                      ),
                      type: Schema.optionalKey(Schema.String.annotate({ description: 'Type' })),
                    }),
                  ).annotate({
                    description:
                      'Information on services sold along with the SKU. Example: a gift package.',
                  }),
                ),
                detailUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Detail URL.' }),
                ),
                ean: Schema.optionalKey(
                  Schema.String.annotate({ description: 'European Article Number.' }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'ID.' })),
                imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
                isGift: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Indicates whether item is a gift.' }),
                ),
                listPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'List price in cents.',
                  }),
                ),
                manualPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Manual price in cents.',
                  }),
                ),
                manualPriceAppliedBy: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'User that applied the manual price, if that is the case.',
                  }),
                ),
                manufacturerCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Manufacturer code.' }),
                ),
                measurementUnit: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Measurement unit' }),
                ),
                modalType: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Modal type.' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
                parentAssemblyBinding: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Parent assembly binding.' }),
                ),
                parentItemIndex: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Parent item index.',
                  }),
                ),
                preSaleDate: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Presale date.' }),
                ),
                price: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Price in cents.' }),
                ),
                priceDefinition: Schema.optionalKey(
                  Schema.Struct({
                    calculatedSellingPrice: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Calculated selling price in cents.',
                      }),
                    ),
                    sellingPrices: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          quantity: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Quantity.',
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Value in cents.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Selling prices.' }),
                    ),
                    total: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total in cents.',
                      }),
                    ),
                  }).annotate({ description: 'Price information.' }),
                ),
                priceTags: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      identifier: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Price tag identifier.' }),
                      ),
                      isPercentual: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Indicates whether price tag value is applied through a percentage.',
                        }),
                      ),
                      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
                      rawValue: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({ description: 'Raw value.' }),
                      ),
                      value: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({ description: 'Value.' }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
                  }),
                ),
                priceValidUntil: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Price expiration date and time.' }),
                ),
                productCategories: Schema.optionalKey(
                  Schema.Struct({
                    '{ID}': Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Product category corresponding to the ID in the field key.',
                      }),
                    ),
                  }).annotate({
                    description: 'Object, where each field is an ID from `productCategoryIds.',
                  }),
                ),
                productCategoryIds: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product category IDs.' }),
                ),
                productId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product ID.' }),
                ),
                productRefId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product Ref ID.' }),
                ),
                quantity: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Quantity.' }),
                ),
                refId: Schema.optionalKey(Schema.String.annotate({ description: 'Ref ID.' })),
                rewardValue: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Reward value in cents.',
                  }),
                ),
                seller: Schema.optionalKey(Schema.String.annotate({ description: 'Seller.' })),
                sellerChain: Schema.optionalKey(
                  Schema.Array(Schema.String.annotate({ description: 'Seller.' })).annotate({
                    description:
                      'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                  }),
                ),
                sellingPrice: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                  }),
                ),
                skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
                tax: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Tax value in cents.',
                  }),
                ),
                uniqueId: Schema.optionalKey(
                  Schema.String.annotate({ description: "Order's item unique ID." }),
                ),
                unitMultiplier: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Unit multiplier' }),
                ),
              }),
            ).annotate({ description: 'Information on each item in the order.' }),
          ),
          lastChange: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date of last change.',
              jsonSchemaExamples: ['2019-02-06T20:46:11.7010747+00:00'],
            }),
          ),
          lastMessage: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Last message.' }),
          ),
          marketingData: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Marketing data.' }),
          ),
          marketplace: Schema.optionalKey(MarketplaceSchema),
          marketplaceItems: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Marketplace items.' }),
          ),
          marketplaceOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the order in the marketplace.',
              jsonSchemaExamples: ['ABC-v5195004lux-01'],
            }),
          ),
          marketplaceServicesEndpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Marketplace endpoint for post purchase communication.',
              jsonSchemaExamples: ['http://oms.vtexinternal.com.br/api/oms?an=luxstore'],
            }),
          ),
          merchantName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Merchant name.',
              jsonSchemaExamples: ['luxstore'],
            }),
          ),
          openTextField: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Open text field.' }),
          ),
          orderFormId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'ID of the shopping cart from which the order was created.',
            }),
          ),
          orderGroup: Schema.optionalKey(
            Schema.String.annotate({ description: 'Order group.', jsonSchemaExamples: ['00'] }),
          ),
          orderId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Order ID.',
              jsonSchemaExamples: ['v5195004lux-01'],
            }),
          ),
          origin: Schema.optionalKey(
            Schema.String.annotate({ description: 'Origin.', jsonSchemaExamples: ['Marketplace'] }),
          ),
          packageAttachment: Schema.optionalKey(
            Schema.Struct({
              packages: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    cfop: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Fiscal operation code.' }),
                    ),
                    courier: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Courier.' }),
                    ),
                    courierStatus: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Courier status.' }),
                    ),
                    embeddedInvoice: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Embedded voice in XML.' }),
                    ),
                    invoiceKey: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Invoice key.' }),
                    ),
                    invoiceNumber: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Invoice number.' }),
                    ),
                    invoiceUrl: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Invoice URL.' }),
                    ),
                    invoiceValue: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Invoice value in cents.',
                      }),
                    ),
                    issuanceDate: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Issuance date.' }),
                    ),
                    items: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          description: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Item description.' }),
                          ),
                          itemIndex: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Item index in reference to the position of the item in the `items` array.',
                            }),
                          ),
                          price: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Item price in cents.',
                            }),
                          ),
                          quantity: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Item quantity.',
                            }),
                          ),
                          unitMultiplier: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Item unit multiplier.' }),
                          ),
                        }),
                      ).annotate({ description: 'Information on each item in the package.' }),
                    ),
                    restitutions: Schema.optionalKey(
                      Schema.Struct({
                        refund: Schema.optionalKey(
                          Schema.Struct({
                            items: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  itemIndex: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Item index corresponding to the position of the item in the main `items` array.',
                                    }),
                                  ),
                                  quantity: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Quantity.',
                                    }),
                                  ),
                                }),
                              ).annotate({ description: 'Information on items.' }),
                            ),
                          }).annotate({ description: 'Information on refunds.' }),
                        ),
                      }).annotate({
                        description:
                          'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
                      }),
                    ),
                    trackingNumber: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Tracking number.' }),
                    ),
                    trackingUrl: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Tracking URL.' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Invoice type `Output` for sales and `Input` for returns.',
                      }),
                    ),
                    volumes: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Quantity of packages involved in the order.',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Information on each package.' }),
              ),
            }).annotate({
              description: 'Package attachment.',
              jsonSchemaExamples: [{ packages: [] }],
            }),
          ),
          paymentData: Schema.optionalKey(PaymentDataSchema),
          ratesAndBenefitsData: Schema.optionalKey(RatesAndBenefitsDataSchema),
          roundingError: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Rounding error in cents.',
            }),
          ),
          salesChannel: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sales channel.', jsonSchemaExamples: ['1'] }),
          ),
          sellerOrderId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Seller order ID.',
              jsonSchemaExamples: ['00-v5195004lux-01'],
            }),
          ),
          sellers: Schema.optionalKey(
            Schema.Array(SellerSchema).annotate({ description: 'Array with sellers information.' }),
          ),
          sequence: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Sequence number.',
              jsonSchemaExamples: ['502556'],
            }),
          ),
          shippingData: Schema.optionalKey(ShippingDataSchema),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Status in the order workflow.',
              jsonSchemaExamples: ['invoiced'],
            }),
          ),
          statusDescription: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Status description which is displayed on the Admin panel.',
              jsonSchemaExamples: ['Faturado'],
            }),
          ),
          storePreferencesData: Schema.optionalKey(StorePreferencesDataSchema),
          totals: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Order's total ID.",
                    jsonSchemaExamples: ['Discounts'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "Order's total name.",
                    jsonSchemaExamples: ['Discount total.'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: "Order's total value.",
                    jsonSchemaExamples: [199],
                  }),
                ),
              }),
            ).annotate({ description: "Information on each of the order's totals." }),
          ),
          value: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Value in cents.',
              jsonSchemaExamples: [2499],
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              affiliateId: '',
              allowCancellation: false,
              allowEdition: false,
              approvedBy: null,
              authorizedDate: '2019-01-28T20:33:04+00:00',
              callCenterOperatorData: null,
              cancelReason: null,
              cancelledBy: null,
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
                  attachments: [],
                  bundleItems: [],
                  commission: 0,
                  components: [],
                  detailUrl: '/bay-max-9429485/p',
                  ean: null,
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
                  priceDefinitions: null,
                  priceTags: [],
                  priceValidUntil: null,
                  productId: '9429485',
                  quantity: 1,
                  refId: 'BIGHEROBML',
                  rewardValue: 0,
                  seller: '1',
                  sellerSku: '1234568358',
                  sellingPrice: 3290,
                  shippingPrice: null,
                  tax: 0,
                  taxCode: null,
                  uniqueId: '87F0945396994B349158C7D9C9941442',
                  unitMultiplier: 1,
                },
              ],
              lastChange: '2019-02-06T20:46:11.7010747+00:00',
              lastMessage: null,
              marketingData: null,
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
                        cardHolder: null,
                        cardNumber: null,
                        connectorResponses: {},
                        cvv2: null,
                        dueDate: '2019-02-02',
                        expireMonth: null,
                        expireYear: null,
                        firstDigits: null,
                        giftCardCaption: null,
                        giftCardId: null,
                        giftCardName: null,
                        group: 'bankInvoice',
                        id: 'D3DEECAB3C6C4B9EAF8EF4C1FE062FF3',
                        installments: 1,
                        lastDigits: null,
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
              sellers: [{ id: '1', logo: '', name: 'Loja do Suporte' }],
              sequence: '502556',
              shippingData: {
                address: {
                  addressId: '-1425945657910',
                  addressType: 'residential',
                  city: 'Rio de Janeiro',
                  complement: '3',
                  country: 'BRA',
                  geoCoordinates: [],
                  neighborhood: 'Botafogo',
                  number: '300',
                  postalCode: '22250-040',
                  receiverName: 'Rodrigo Cunha',
                  reference: null,
                  state: 'RJ',
                  street: 'Praia de Botafogo',
                },
                id: 'shippingData',
                logisticsInfo: [
                  {
                    addressId: '-1425945657910',
                    deliveryChannel: 'delivery',
                    deliveryCompany: 'Todos os CEPS',
                    deliveryIds: [
                      {
                        courierId: '197a56f',
                        courierName: 'Todos os CEPS',
                        dockId: '1',
                        quantity: 1,
                        warehouseId: '1_1',
                      },
                    ],
                    deliveryWindow: null,
                    itemIndex: 0,
                    listPrice: 1160,
                    lockTTL: '10d',
                    pickupStoreInfo: {
                      additionalInfo: null,
                      address: null,
                      dockId: null,
                      friendlyName: null,
                      isPickupStore: false,
                    },
                    polygonName: null,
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
                        name: 'Normal',
                        pickupStoreInfo: {
                          additionalInfo: null,
                          address: null,
                          dockId: null,
                          friendlyName: null,
                          isPickupStore: false,
                        },
                        polygonName: null,
                        price: 1160,
                        shippingEstimate: '5bd',
                      },
                      {
                        deliveryChannel: 'delivery',
                        deliveryWindow: null,
                        id: 'Expressa',
                        name: 'Expressa',
                        pickupStoreInfo: {
                          additionalInfo: null,
                          address: null,
                          dockId: null,
                          friendlyName: null,
                          isPickupStore: false,
                        },
                        polygonName: null,
                        price: 1160,
                        shippingEstimate: '5bd',
                      },
                      {
                        deliveryChannel: 'delivery',
                        deliveryWindow: null,
                        id: 'Quebra Kit',
                        name: 'Quebra Kit',
                        pickupStoreInfo: {
                          additionalInfo: null,
                          address: null,
                          dockId: null,
                          friendlyName: null,
                          isPickupStore: false,
                        },
                        polygonName: null,
                        price: 1392,
                        shippingEstimate: '2bd',
                      },
                      {
                        deliveryChannel: 'delivery',
                        deliveryWindow: null,
                        id: 'Sob Encomenda',
                        name: 'Sob Encomenda',
                        pickupStoreInfo: {
                          additionalInfo: null,
                          address: null,
                          dockId: null,
                          friendlyName: null,
                          isPickupStore: false,
                        },
                        polygonName: null,
                        price: 1392,
                        shippingEstimate: '32bd',
                      },
                    ],
                  },
                ],
                selectedAddresses: [
                  {
                    addressId: '-1425945657910',
                    addressType: 'residential',
                    city: 'Rio de Janeiro',
                    complement: '10',
                    country: 'BRA',
                    geoCoordinates: [],
                    neighborhood: 'Botafogo',
                    number: '518',
                    postalCode: '22250-040',
                    receiverName: 'Rodrigo Cunha',
                    reference: null,
                    state: 'RJ',
                    street: 'Praia de Botafogo',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdActionsStartHandling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Reason for cancelling the order.',
              jsonSchemaExamples: ['Unexpected stock shortage'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date and time when the notification was received.',
            }),
          ),
          orderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identification of the order in the seller.' }),
          ),
          receipt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Protocol code generated by the update. It may be `null`.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              date: '2014-02-07T15:22:56.7612218-02:00',
              orderId: '123543123',
              receipt: '38e0e47da2934847b489216d208cfd91',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
          cfop: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fiscal code used in Brazil.',
              jsonSchemaExamples: ['6.104'],
            }),
          ),
          courier: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the carrier responsible for delivering the order.\n\r> This field should only be used when sending **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
            }),
          ),
          extraValue: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Extra value in the invoice in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
              jsonSchemaExamples: [100],
            }),
          ),
          invoiceKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Invoice key.' }),
          ),
          invoiceNumber: Schema.String.annotate({
            description: 'Number that identifies the invoice.',
            jsonSchemaExamples: ['123456789'],
          }),
          invoiceUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
            }),
          ),
          invoiceValue: Schema.String.annotate({
            description:
              'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
            jsonSchemaExamples: [2499],
          }),
          issuedDate: Schema.String.annotate({
            description: 'Issuance date of the invoice in ISO format.',
            jsonSchemaExamples: ['2020-07-15'],
          }),
          items: Schema.Array(Item1Schema).annotate({
            description: 'Array containing the SKUs that are being invoiced.',
          }),
          trackingNumber: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Code that identifies the order tracking.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
            }),
          ),
          trackingUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'URL used to track the order.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
            }),
          ),
          type: Schema.String.annotate({
            description:
              'The type of invoice. There are two possible values: `"Output"` and `"Input"`. The `"Output"` type should be used when the invoice you are sending is a selling invoice. The `"Input"` type should be used when you send a return invoice.',
            jsonSchemaExamples: ['Output'],
          }),
          volumes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of volumes in the invoice.',
              jsonSchemaExamples: [3],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date and time when the notification was received.',
            }),
          ),
          orderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identification of the order in the seller.' }),
          ),
          receipt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Protocol code generated by the update. It may be `null`.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              date: '2014-02-07T15:22:56.7612218-02:00',
              orderId: '123543123',
              receipt: '38e0e47da2934847b489216d208cfd91',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['70caf3941s6df1'] }),
          paymentId: Schema.String.annotate({
            jsonSchemaExamples: ['45hsfg5jkyu1384jdsfgh654sfgj1'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
