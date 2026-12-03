import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ChangesAttachmentSchema,
  ClientProfileDataSchema,
  CommititemfeedorderstatusRequestSchema,
  EventSchema,
  ExportCompletedResponseSchema,
  ExportInProgressResponseSchema,
  FeedConfigurationRequestSchema,
  GetConversationSchema,
  GetPaymenttransactionSchema,
  GetfeedorderstatusSchema,
  HookConfigurationRequestSchema,
  HookConfigurationSchema,
  Item1Schema,
  ListOrdersSchema,
  MarketplaceSchema,
  PaymentDataSchema,
  RatesAndBenefitsDataSchema,
  RegisterChangeSchema,
  SellerSchema,
  ShippingDataSchema,
  StorePreferencesDataSchema,
  TestJSONataExpressionSchema,
  UpdateTrackingStatusSchema,
  UpdatepartialinvoiceSendTrackingNumberSchema,
  UserorderdetailsSchema,
  UserorderslistSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiCheckoutPvtConfigurationWindowToChangeSeller: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCheckoutPvtConfigurationWindowToChangeSeller: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          waitingTime: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtAdminReportsCompleted: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportCompletedResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtAdminReportsInprogress: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportInProgressResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtFeedOrdersStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxLot: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{maxLot}}'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderBy: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('v502556llux-01,asc')),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
          f_creationDate: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('creationDate:[2016-01-01T02:00:00.000Z TO 2021-01-01T01:59:59.999Z]'),
            ),
          ),
          f_hasInputInvoice: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          q: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                '- OrderID: v212333lux-02 \r\n- Client email: taylor@email.com \r\n- Client document: 21133355524 \r\n- Client name: Taylor',
              ),
            ),
          ),
          utc: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-2000)),
          ),
          f_shippingEstimate: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('0.days')),
          ),
          f_invoicedDate: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('invoicedDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]'),
            ),
          ),
          f_authorizedDate: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('creationDate:[2022-01-01T02:00:00.000Z TO 2022-01-02T01:59:59.999Z]'),
            ),
          ),
          f_UtmSource: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('christmas_campaign')),
          ),
          f_sellerNames: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('SellerName')),
          ),
          f_callCenterOperatorName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Operator%20Name')),
          ),
          f_salesChannel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Main'))),
          salesChannelId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
          f_affiliateId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('WLM'))),
          f_status: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('ready-for-handling')),
          ),
          incompleteOrders: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          f_paymentNames: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Visa'))),
          f_RnB: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Free+Shipping'))),
          searchField: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed(
                "\r\n- SKU ID: `25` \r\n- Gift List ID: `11223` \r\n- Transaction ID (TID): `54546300238810034995829230012` \r\n- PCI Connector's Transaction ID (TID): `7032909234899834298423209` \r\n- Payment ID (PID): `2` \r\n- Connector's NSU: `2437281`",
              ),
            ),
          ),
          f_isInstore: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrdersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({
            jsonSchemaExamples: ['1172452900788-01 or seq501456'],
          }),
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
            Schema.NullOr(Schema.String).annotate({
              description: 'User that approved the order, in case of manual approval.',
            }),
          ),
          authorizedDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date in which the order was authorized in UTC.',
            }),
          ),
          callCenterOperatorData: Schema.optionalKey(Schema.NullOr(Schema.String)),
          cancelReason: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Reason for cancelation.' }),
          ),
          cancelledBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'User that canceled the order.' }),
          ),
          changesAttachment: Schema.optionalKey(ChangesAttachmentSchema),
          clientProfileData: Schema.optionalKey(ClientProfileDataSchema),
          commercialConditionData: Schema.optionalKey(Schema.NullOr(Schema.String)),
          creationDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Creation date.' }),
          ),
          customData: Schema.optionalKey(Schema.NullOr(Schema.String)),
          emailTracked: Schema.optionalKey(
            Schema.String.annotate({ description: 'Email tracked.' }),
          ),
          followUpEmail: Schema.optionalKey(Schema.String),
          giftRegistryData: Schema.optionalKey(Schema.NullOr(Schema.String)),
          hostname: Schema.optionalKey(Schema.String),
          invoiceData: Schema.optionalKey(
            Schema.NullOr(Schema.Struct({})).annotate({
              description: "Information pertinent to the order's invoice.",
            }),
          ),
          invoicedDate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Date in which the order was invoiced in UTC.',
            }),
          ),
          isCheckedIn: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates whether client is checked in.' }),
          ),
          isCompleted: Schema.optionalKey(Schema.Boolean),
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
                      Schema.Struct({
                        cubicweight: Schema.optionalKey(
                          Schema.Number.annotate({ description: "The item's cubic weight." }),
                        ),
                        height: Schema.optionalKey(
                          Schema.Number.annotate({ description: "The item's height." }),
                        ),
                        length: Schema.optionalKey(
                          Schema.Number.annotate({ description: "The item's length." }),
                        ),
                        weight: Schema.optionalKey(
                          Schema.Number.annotate({ description: "The item's weight." }),
                        ),
                        width: Schema.optionalKey(
                          Schema.Number.annotate({ description: "The item's width." }),
                        ),
                      }).annotate({ description: 'Dimension of the item.' }),
                    ),
                    offeringInfo: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Offering information.',
                      }),
                    ),
                    offeringType: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'Offering type.' }),
                    ),
                    offeringTypeId: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'Offering type ID.' }),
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
                  Schema.NullOr(Schema.String).annotate({
                    description: 'European Article Number.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'ID.' })),
                imageUrl: Schema.optionalKey(Schema.String.annotate({ description: 'Image URL.' })),
                isGift: Schema.optionalKey(
                  Schema.NullOr(Schema.Boolean).annotate({
                    description: 'Indicates whether item is a gift.',
                  }),
                ),
                listPrice: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'List price in cents.',
                  }),
                ),
                manualPrice: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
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
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Parent assembly binding.',
                  }),
                ),
                parentItemIndex: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Parent item index.',
                  }),
                ),
                preSaleDate: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Presale date.' }),
                ),
                price: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Price in cents.',
                  }),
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
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Price expiration date and time.',
                  }),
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
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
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
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                  }),
                ),
                skuName: Schema.optionalKey(Schema.String.annotate({ description: 'SKU name.' })),
                tax: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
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
            Schema.NullOr(Schema.String).annotate({ description: 'Date of last change.' }),
          ),
          lastMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          marketingData: Schema.optionalKey(Schema.NullOr(Schema.String)),
          marketplace: Schema.optionalKey(MarketplaceSchema),
          marketplaceItems: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Marketplace items.' }),
          ),
          marketplaceOrderId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID of the order in the marketplace.',
            }),
          ),
          marketplaceServicesEndpoint: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Marketplace endpoint for post purchase communication.',
            }),
          ),
          merchantName: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Merchant name.' }),
          ),
          openTextField: Schema.optionalKey(Schema.NullOr(Schema.String)),
          orderFormId: Schema.optionalKey(Schema.String),
          orderGroup: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Order group.' }),
          ),
          orderId: Schema.optionalKey(Schema.String.annotate({ description: 'Order ID.' })),
          origin: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Origin.' }),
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
                      Schema.String.annotate({
                        description:
                          'The name of the carrier responsible for delivering the order.',
                      }),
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
                      Schema.String.annotate({
                        description: 'Number that identifies the invoice.',
                      }),
                    ),
                    invoiceUrl: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'Invoice URL.' }),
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
                            Schema.String.annotate({ description: 'Description.' }),
                          ),
                          itemIndex: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Item index in reference to the position of the item in the `items` array.',
                            }),
                          ),
                          price: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Price in cents.',
                            }),
                          ),
                          quantity: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Quantity.',
                            }),
                          ),
                          unitMultiplier: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Unit multiplier.' }),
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
                      Schema.String.annotate({
                        description:
                          'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
                      }),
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
          roundingError: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          salesChannel: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Sales channel.' }),
          ),
          sellerOrderId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Seller order ID.' }),
          ),
          sellers: Schema.optionalKey(Schema.Array(SellerSchema).annotate({ description: '' })),
          sequence: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Sequence number.' }),
          ),
          shippingData: Schema.optionalKey(ShippingDataSchema),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status in the order workflow.' }),
          ),
          statusDescription: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '`Deprecated`. Status description which is displayed on the Admin panel.',
            }),
          ),
          storePreferencesData: Schema.optionalKey(StorePreferencesDataSchema),
          totals: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: "Order's total ID." }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: "Order's total name." }),
                ),
                value: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: "Order's total value.",
                  }),
                ),
              }),
            ).annotate({ description: "Information on each of the order's totals." }),
          ),
          value: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Value in cents.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          reason: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Unexpected stock shortage')),
          ).annotate({ description: 'Reason for cancelling the order.' }),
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
  postApiOmsPvtOrdersOrderIdChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          discountValue: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'This field can be used to apply a discount to the total value of the order. Value in cents.',
            }),
          incrementValue: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'This field can be used to increment the total value of the order. Value in cents.',
            }),
          itemsAdded: Schema.Array(
            Schema.Struct({
              id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
                description: 'Product ID of the item.',
              }),
              price: Schema.Number.check(Schema.isInt32())
                .pipe(Schema.withDecodingDefault(Effect.succeed(2499)))
                .annotate({ description: 'Price of the item in cents.' }),
              quantity: Schema.Number.check(Schema.isInt32())
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({ description: 'Amount of items to be added.' }),
            }),
          ).annotate({ description: 'List of items that should be added to the order.' }),
          itemsRemoved: Schema.Array(
            Schema.Struct({
              id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
                description: 'Product ID of the item.',
              }),
              price: Schema.Number.check(Schema.isInt32())
                .pipe(Schema.withDecodingDefault(Effect.succeed(2499)))
                .annotate({ description: 'Price of the item in cents.' }),
              quantity: Schema.Number.check(Schema.isInt32())
                .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                .annotate({ description: 'Amount of items to be removed.' }),
            }),
          ).annotate({ description: 'List of items that should be removed from the order.' }),
          reason: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Stock shortage')),
          ).annotate({
            description:
              'Reason for order change. This may be shown to the shopper in the UI or transactional emails.',
          }),
          requestId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('change-request-0123')),
          ).annotate({
            description:
              'Request identification of the change. Only the first change made with each `requestId` will be effective on a given order. Use different IDs for different changes to the same order.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtOrdersOrderIdConversationMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          reason: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GetConversationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdInteractions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          message: Schema.String,
          source: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          courier: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the carrier responsible for delivering the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
            }),
          ),
          dispatchedDate: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('2019-02-08T13:16:13.4617653+00:00')))
            .annotate({ description: 'Order dispatch date. May be `null`.' }),
          embeddedInvoice: Schema.NullOr(Schema.String)
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed(
                  '<NFe>\r\n<infNFe Id="NFe34687999999090910270550010000000015180000000000" versao="1.10">\r\n<ide>\r\n<cUF>37</cUF>\r\n<cNF>000005177</cNF>\r\n<natOp>Venda a vista</natOp>\r\n<indPag>0</indPag>\r\n<mod>55</mod>\r\n<serie>1</serie>\r\n<nNF>1</nNF>\r\n<dEmi>2018-07-06</dEmi>\r\n<dSaiEnt>2018-07-06</dSaiEnt>\r\n<tpNF>0</tpNF>\r\n<cMunFG>79950308</cMunFG>\r\n<tpImp>1</tpImp>\r\n<tpEmis>1</tpEmis>\r\n<cDV>3</cDV>\r\n<tpAmb>2</tpAmb>\r\n<finNFe>1</finNFe>\r\n<procEmi>0</procEmi>\r\n<verProc>NF-eletronica.com</verProc>\r\n</ide>\r\n<emit>\r\n<CNPJ>99999090998760</CNPJ>\r\n<xNome>NF-e Associacao NF-e</xNome>\r\n<xFant>NF-e</xFant>\r\n<enderEmit>\r\n<xLgr>Rua Central</xLgr>\r\n<nro>100</nro>\r\n<xCpl>Fundos</xCpl>\r\n<xBairro>Distrito Industrial</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Município</xMun>\r\n<UF>SP</UF>\r\n<CEP>0000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>Brasil</xPais>\r\n<fone>1733021717</fone>\r\n</enderEmit>\r\n<IE>123456789012</IE>\r\n</emit>\r\n<dest>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>DISTRIBUIDORA DE AGUAS MINERAIS</xNome>\r\n<enderDest>\r\n<xLgr>AV DAS FONTES</xLgr>\r\n<nro>1777</nro>\r\n<xCpl>1001 ANDAR</xCpl>\r\n<xBairro>PARQUE</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>Sao Paulo</xMun>\r\n<UF>SP</UF>\r\n<CEP>00000000</CEP>\r\n<cPais>1058</cPais>\r\n<xPais>BRASIL</xPais>\r\n<fone>3900000000</fone>\r\n</enderDest>\r\n<IE> </IE>\r\n</dest>\r\n<retirada>\r\n<CNPJ>000000000004</CNPJ>\r\n<xLgr>AV PAULISTA</xLgr>\r\n<nro>12345</nro>\r\n<xCpl>TERREO</xCpl>\r\n<xBairro>CERQUEIRA CESAR</xBairro>\r\n<cMun>0000000</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</retirada>\r\n<entrega>\r\n<CNPJ>00000000299000194</CNPJ>\r\n<xLgr>AV FARIA LIMA</xLgr>\r\n<nro>154400</nro>\r\n<xCpl>156 ANDAR</xCpl>\r\n<xBairro>PINHEIROS</xBairro>\r\n<cMun>0000308</cMun>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</entrega>\r\n<det nItem="1">\r\n<prod>\r\n<cProd>00001</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>dz</uCom>\r\n<qCom>1000000.0000</qCom>\r\n<vUnCom>1</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>12000000.0000</qTrib>\r\n<vUnTrib>1</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<det nItem="2">\r\n<prod>\r\n<cProd>00002</cProd>\r\n<cEAN/>\r\n<xProd>Agua Mineral</xProd>\r\n<CFOP>5101</CFOP>\r\n<uCom>pack</uCom>\r\n<qCom>5000000.0000</qCom>\r\n<vUnCom>2</vUnCom>\r\n<vProd>10000000.00</vProd>\r\n<cEANTrib/>\r\n<uTrib>und</uTrib>\r\n<qTrib>3000000.0000</qTrib>\r\n<vUnTrib>0.3333</vUnTrib>\r\n</prod>\r\n<imposto>\r\n<ICMS>\r\n<ICMS00>\r\n<orig>0</orig>\r\n<CST>00</CST>\r\n<modBC>0</modBC>\r\n<vBC>10000000.00</vBC>\r\n<pICMS>18.00</pICMS>\r\n<vICMS>1800000.00</vICMS>\r\n</ICMS00>\r\n</ICMS>\r\n<PIS>\r\n<PISAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pPIS>0.65</pPIS>\r\n<vPIS>65000</vPIS>\r\n</PISAliq>\r\n</PIS>\r\n<COFINS>\r\n<COFINSAliq>\r\n<CST>01</CST>\r\n<vBC>10000000.00</vBC>\r\n<pCOFINS>2.00</pCOFINS>\r\n<vCOFINS>200000.00</vCOFINS>\r\n</COFINSAliq>\r\n</COFINS>\r\n</imposto>\r\n</det>\r\n<total>\r\n<ICMSTot>\r\n<vBC>20000000.00</vBC>\r\n<vICMS>18.00</vICMS>\r\n<vBCST>0</vBCST>\r\n<vST>0</vST>\r\n<vProd>20000000.00</vProd>\r\n<vFrete>0</vFrete>\r\n<vSeg>0</vSeg>\r\n<vDesc>0</vDesc>\r\n<vII>0</vII>\r\n<vIPI>0</vIPI>\r\n<vPIS>130000.00</vPIS>\r\n<vCOFINS>400000.00</vCOFINS>\r\n<vOutro>0</vOutro>\r\n<vNF>20000000.00</vNF>\r\n</ICMSTot>\r\n</total>\r\n<transp>\r\n<modFrete>0</modFrete>\r\n<transporta>\r\n<CNPJ>00000000000000</CNPJ>\r\n<xNome>Distribuidora de Bebidas Fazenda de SP Ltda.</xNome>\r\n<IE>00000000999119</IE>\r\n<xEnder>Rua Central 100 - Fundos - Distrito Industrial</xEnder>\r\n<xMun>SAO PAULO</xMun>\r\n<UF>SP</UF>\r\n</transporta>\r\n<veicTransp>\r\n<placa>BXI1717</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</veicTransp>\r\n<reboque>\r\n<placa>UUU0000</placa>\r\n<UF>SP</UF>\r\n<RNTC>123456789</RNTC>\r\n</reboque>\r\n<vol>\r\n<qVol>10000</qVol>\r\n<esp>CAIXA</esp>\r\n<marca>LINDOYA</marca>\r\n<nVol>500</nVol>\r\n<pesoL>1000000000.000</pesoL>\r\n<pesoB>1200000000.000</pesoB>\r\n<lacres>\r\n<nLacre>XYZ10231486</nLacre>\r\n</lacres>\r\n</vol>\r\n</transp>\r\n<infAdic>\r\n<infAdFisco>Nota Fiscal de exemplo NF-eletronica.com</infAdFisco>\r\n</infAdic>\r\n</infNFe>\r\n<Signature>\r\n<SignedInfo>\r\n<CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-0321120010315"/>\r\n<SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/>\r\n<Reference URI="#NFe3508059999977777777705500100000000000000000">\r\n<Transforms>\r\n<Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>\r\n<Transform Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-66666615"/>\r\n</Transforms>\r\n<DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/>\r\n<DigestValue>xFzhgdgnhjSD1e9uqe04lnoHT4ZzLSY=</DigestValue>\r\n</Reference>\r\n</SignedInfo>\r\n<SignatureValue>\r\nIz5Z3PLQbzZt9jnBtr6xsmHZMOu/3plXG9xxfFjRCQYGnD1rjlhzBGrqt026Ca2VHHM/bHNepi6FuFkAi595GScKVuHREUotzifE2OIjgavvTOrMwbXG7+0LYgkwPFiPCao2S33UpZe7MneaxcmKQGKQZw1fP8fsWmaQ4cczZT8=\r\n</SignatureValue>\r\n<KeyInfo>\r\n<X509Data>\r\n<X509Certificate>\r\nMIIEuzCCA6OgAwIBAgIDMTMxMA0GasfFSDAGQUAMIGSMQswCQYDVQQGEwJCUjELMAkGA1UECBMCUlMxFTATBgNVBAcTDFBvcnRvIEFsZWdyZTEdMBsGA1UEChMUVGVzdGUgUHJvamV0byBORmUgUlMxHTAbBgNVBAsTFFRlc3RlIFByb2pldG8gTkZlIFJTMSEwHwYDVQQDExhORmUgLSBBQyBJbnRlcm1lZGlhcmlhIDEwHhcNMDgwNDI4MDkwMTAyWhcNMDkwNDMwMjM1OTU5WjCBnjELMAkGA1UECBMCUlMxHTAfvw4567DRhg76FByb2pldG8gTkZlIFJTMR0wGwYDVQQKExRUZXN0ZSBQcm9qZXRvIE5GZSBSUzEVMBMGA1UEBxMMUE9SVE8gQUxFR1JFMQswCQYDVQQGEwJCUjEtMCsGA1UEAxMkTkZlIC0gQXNzb2NpYWNhbyBORi1lOjk5OTk5MDkwOTEwMjcwMIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDDh6RRv0bj4RYX+tDQrZRb5opa77LBVVs+6LphIfSF3TSWPfnKh0+xLlBFdmnB5YGgbbW9Uon6pZQTfaC8jZhRhI5eFRRofY/Ugoeo0NGt6PcIQNZQd6lLQ/ASd1qWwjqJoEa7udriKjy3h351Mf1bng1VxS1urqC3Dn39ZWIEwQIDAQABo4IBjjCCAYowIgYDVR0jAQEABBgwFoAUPT5TqhNWAm+ZpcVsvB7malDBjEQwDwYDVR0TAQH/BAUwAwEBADAPBgNVHQ8BAf8EBQMDAOAAMAwGA1UdIAEBAAQCMAAwgbwGA1UdEQEBAASBsTCBrqA4BgVgTAEDBKAvBC0wNzA4MTk1MTE1MTk0NTMxMDg3MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDCgHQYFYEwBAwKgFAQSRmVybmFuZG8gQ2FudG8gQWx0oBkGBWBMAQMDoBAEDjk5OTk5MDkwOTEwMjcwoBcGBWBMAQMHoA4EDDAwMDAwMDAwMDAwMIEfZmVybmFuZG8tYWx0QHByb2NlcmdzLnJzLmdvdi5icjAgBgNVHSUBAf8EFjAUBggrBgEFBQcDAgYIKwYBBQUHAwQwUwYDVR0fAQEABEkwRzBFoEOgQYY/aHR0cDovL25mZWNlcnRpZmljYWRvLnNlZmF6LnJzLmdvdi5ici9MQ1IvQUNJbnRlcm1lZGlhcmlhMzguY3JsMA0GCSqGSIb3DQEBBQUAA4IBAQCNPpaZ3Byu3/70nObXE8NiM53j1ddIFXsb+v2ghCVd4ffExv3hYc+/a3lfgV8H/WfQsdSCTzS2cHrd4Aasr/eXfclVDmf2hcWz+R7iysOHuT6B6r+DvV3JcMdJJCDdynR5REa+zViMnVZo1G3KuceQ7/y5X3WFNVq4kwHvonJ9oExsWyw8rTwUK5bsjz0A2yEwXkmkJIngnF41sP31+9jCImiqkXcmsesFhxzX7iurAQAQCZOm7iwMWxQKcAjXCZrgSZWRQy6mU224sX3HTArHahmLJ9Iw+WYAua5qBJsiN6PC7v5tfhdsgGD46DHMnOecxvkkPolDUyBa7d7xwgm\r\n</X509Certificate>\r\n</X509Data>\r\n</KeyInfo>\r\n</Signature>\r\n</NFe>',
                ),
              ),
            )
            .annotate({
              description:
                'XML text of the invoice, not the URL. This field is very important for external marketplace integrations such as Mercado Libre.',
            }),
          invoiceKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: '' }),
          ),
          invoiceNumber: Schema.NullOr(Schema.String).annotate({
            description: 'Number that identifies the invoice.',
          }),
          invoiceUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
            }),
          ),
          invoiceValue: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('2499')),
          ).annotate({
            description:
              'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
          }),
          issuanceDate: Schema.String.annotate({
            description: 'Issuance date of the invoice. You must add date and time in this field.',
            jsonSchemaExamples: ['2019-01-31T18:25:43-05:00'],
          }),
          items: Schema.Array(Item1Schema).annotate({
            description: 'Array containing the SKUs that are being invoiced.',
          }),
          trackingNumber: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
            }),
          ),
          trackingUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The URL used to track the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
            }),
          ),
          type: Schema.String.annotate({
            description:
              'The type of invoice. There are two possible values: **Output** and **Input**. The Output type should be used when the invoice you are sending is a selling invoice. The Input type should be used when you send a return invoice.',
          }),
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
  patchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['000030711'] }),
          courier: Schema.NullOr(Schema.String).annotate({
            description: 'The name of the carrier responsible for delivering the order.',
          }),
          dispatchedDate: Schema.NullOr(Schema.String).annotate({
            description:
              'Date when the package was dispatched. For example, 2023-01-08T13:16:13.4617653+00:00.',
          }),
          trackingNumber: Schema.String.annotate({
            description: 'The number code that identifies the order tracking.',
          }),
          trackingUrl: Schema.NullOr(Schema.String).annotate({
            description: 'Package tracking URL.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatepartialinvoiceSendTrackingNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTracking: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          invoiceNumber: Schema.String.annotate({ jsonSchemaExamples: ['000030711'] }),
          deliveredDate: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed('2022-10-01 21:15')))
            .annotate({
              description:
                'Date and time of when the package was delivered. Note that it is different from the tracking date parameter. The `deliveredDate` format is `yyyy-mm-dd hh:mm`.',
            }),
          events: Schema.Array(EventSchema).annotate({ description: '' }),
          isDelivered: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTrackingStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtOrdersOrderIdPaymentTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPaymenttransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
          paymentId: Schema.String.annotate({
            jsonSchemaExamples: ['F5C1A4E20D3B4E07B7E871F5B5BC9F91'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdStartHandling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsUserOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientEmail: Schema.String.annotate({ jsonSchemaExamples: ['customer@mail.com'] }),
          page: Schema.String.annotate({ jsonSchemaExamples: ['15'] }),
          per_page: Schema.String.annotate({ jsonSchemaExamples: ['15'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserorderslistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsUserOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientEmail: Schema.String.annotate({ jsonSchemaExamples: ['customer@mail.com'] }),
          orderId: Schema.String.annotate({ jsonSchemaExamples: ['1172452900788-01'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserorderdetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersExpressionsJsonata: t.procedure
    .input(Schema.toStandardSchemaV1(TestJSONataExpressionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersFeed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxlot: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{maxLot}}'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GetfeedorderstatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersFeed: t.procedure
    .input(Schema.toStandardSchemaV1(CommititemfeedorderstatusRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersFeedConfig: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approximateAgeOfOldestMessageInSeconds: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Aproximate age of the oldest message in the feed, measured in seconds.',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Struct({
              disableSingleFire: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
                }),
              ),
              expression: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is `FromOrders`.',
                }),
              ),
              status: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({
                    description: 'Order status to be filtered in the feed.',
                  }),
                ).annotate({
                  description:
                    'List of order statuses that should be included in the feed. This should only be used in case `type` is `FromWorkflow`.',
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Determines what orders appear in the feed and how they are filtered. If a feed has the `FromWorkflow` type configuration, it will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field. A feed with the `FromOrders` type configuration gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions set in the `expression` field.',
                }),
              ),
            }).annotate({
              description: 'Information on how orders are filtered to show on the feed.',
            }),
          ),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Current number of messages in the feed, including messages that may not be visible due to time out after retrieval.',
            }),
          ),
          queue: Schema.optionalKey(
            Schema.Struct({
              MessageRetentionPeriodInSeconds: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Maximum life span of an order update after it gets to the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
                }),
              ),
              visibilityTimeoutInSeconds: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Period of time for which an item is not visible in the feed after it has been retrieved with the Get feed items request. Measured in seconds.',
                }),
              ),
            }).annotate({ description: 'Information that define the functioning of the queue.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersFeedConfig: t.procedure
    .input(Schema.toStandardSchemaV1(FeedConfigurationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrdersFeedConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrdersHookConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientEmail: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['customer@mail.com'] }),
          ),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          per_page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['15'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersHookConfig: t.procedure
    .input(Schema.toStandardSchemaV1(HookConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(HookConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrdersHookConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
