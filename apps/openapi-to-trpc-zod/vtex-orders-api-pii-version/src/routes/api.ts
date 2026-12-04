import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        f_hasInputInvoice: z.boolean().default(false).exactOptional(),
        f_creationDate: z
          .string()
          .meta({
            description:
              'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
            examples: ['creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]'],
          }),
        page: z.int().meta({ description: 'Number of the page to be retrieved.', examples: [1] }),
        per_page: z.int().meta({ description: 'Number of orders per page.', examples: [15] }),
        q: z
          .string()
          .meta({ description: 'Full-text search for the orders.', examples: ['Postman Test'] })
          .exactOptional(),
      }),
    )
    .output(ListOrdersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersPvtDocumentOrderId: t.procedure
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['70caf3941s6df1'] }),
        reason: z
          .string()
          .meta({ examples: ['data-validation'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          affiliateId: z
            .string()
            .meta({
              description:
                'Three letter code identifying the marketplace where the order was placed.',
              examples: ['ABC'],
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
            .meta({
              description: 'User that approved the order, in case of manual approval.',
              examples: ['alex@store.com'],
            })
            .exactOptional(),
          authorizedDate: z
            .string()
            .meta({ description: 'Date in which the order was authorized in UTC.' })
            .exactOptional(),
          callCenterOperatorData: z
            .string()
            .nullable()
            .meta({ description: 'Call center operator data.' })
            .exactOptional(),
          cancelReason: z
            .string()
            .meta({ description: 'Reason for cancelation.', examples: ['Stock shortage.'] })
            .exactOptional(),
          cancelledBy: z
            .string()
            .meta({ description: 'User that canceled the order.', examples: ['alex@store.com'] })
            .exactOptional(),
          changesAttachment: ChangesAttachmentSchema.exactOptional(),
          clientProfileData: ClientProfileDataSchema.exactOptional(),
          commercialConditionData: z
            .string()
            .nullable()
            .meta({ description: 'Commercial condition data.' })
            .exactOptional(),
          creationDate: z
            .string()
            .meta({ description: 'Creation date.', examples: ['2019-01-28T20:09:43+00:00'] })
            .exactOptional(),
          customData: z.string().nullable().meta({ description: 'Custom data.' }).exactOptional(),
          emailTracked: z
            .string()
            .meta({ description: 'Email tracked.', examples: ['clark.kent@example.com'] })
            .exactOptional(),
          followUpEmail: z.string().meta({ description: 'Follow up email.' }).exactOptional(),
          giftRegistryData: z
            .string()
            .nullable()
            .meta({ description: 'Gift registry data.' })
            .exactOptional(),
          hostname: z.string().meta({ description: 'Host name.' }).exactOptional(),
          invoiceData: z
            .object({})
            .nullable()
            .meta({ description: "Information pertinent to the order's invoice." })
            .exactOptional(),
          invoicedDate: z
            .string()
            .meta({ description: 'Date in which the order was invoiced in UTC.' })
            .exactOptional(),
          isCheckedIn: z
            .boolean()
            .meta({ description: 'Indicates whether client is checked in.' })
            .exactOptional(),
          isCompleted: z
            .boolean()
            .meta({ description: 'Indicates whether order is completed.' })
            .exactOptional(),
          items: z
            .array(
              z.object({
                additionalInfo: z
                  .object({
                    brandId: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                    brandName: z.string().meta({ description: 'Brand name.' }).exactOptional(),
                    dimension: z.string().meta({ description: 'Dimension.' }).exactOptional(),
                    offeringInfo: z
                      .string()
                      .meta({ description: 'Offering information.' })
                      .exactOptional(),
                    offeringType: z
                      .string()
                      .meta({ description: 'Offering type.' })
                      .exactOptional(),
                    offeringTypeId: z
                      .string()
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
                ean: z.string().meta({ description: 'European Article Number.' }).exactOptional(),
                id: z.string().meta({ description: 'ID.' }).exactOptional(),
                imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
                isGift: z
                  .boolean()
                  .meta({ description: 'Indicates whether item is a gift.' })
                  .exactOptional(),
                listPrice: z.int().meta({ description: 'List price in cents.' }).exactOptional(),
                manualPrice: z
                  .int()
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
                  .meta({ description: 'Parent assembly binding.' })
                  .exactOptional(),
                parentItemIndex: z
                  .int()
                  .meta({ description: 'Parent item index.' })
                  .exactOptional(),
                preSaleDate: z.string().meta({ description: 'Presale date.' }).exactOptional(),
                price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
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
                  .meta({
                    description:
                      'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                  })
                  .exactOptional(),
                skuName: z.string().meta({ description: 'SKU name.' }).exactOptional(),
                tax: z.int().meta({ description: 'Tax value in cents.' }).exactOptional(),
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
            .meta({
              description: 'Date of last change.',
              examples: ['2019-02-06T20:46:11.7010747+00:00'],
            })
            .exactOptional(),
          lastMessage: z.string().nullable().meta({ description: 'Last message.' }).exactOptional(),
          marketingData: z
            .string()
            .nullable()
            .meta({ description: 'Marketing data.' })
            .exactOptional(),
          marketplace: MarketplaceSchema.exactOptional(),
          marketplaceItems: z
            .array(z.string())
            .meta({ description: 'Marketplace items.' })
            .exactOptional(),
          marketplaceOrderId: z
            .string()
            .meta({
              description: 'ID of the order in the marketplace.',
              examples: ['ABC-v5195004lux-01'],
            })
            .exactOptional(),
          marketplaceServicesEndpoint: z
            .string()
            .meta({
              description: 'Marketplace endpoint for post purchase communication.',
              examples: ['http://oms.vtexinternal.com.br/api/oms?an=luxstore'],
            })
            .exactOptional(),
          merchantName: z
            .string()
            .meta({ description: 'Merchant name.', examples: ['luxstore'] })
            .exactOptional(),
          openTextField: z
            .string()
            .nullable()
            .meta({ description: 'Open text field.' })
            .exactOptional(),
          orderFormId: z
            .string()
            .meta({ description: 'ID of the shopping cart from which the order was created.' })
            .exactOptional(),
          orderGroup: z
            .string()
            .meta({ description: 'Order group.', examples: ['00'] })
            .exactOptional(),
          orderId: z
            .string()
            .meta({ description: 'Order ID.', examples: ['v5195004lux-01'] })
            .exactOptional(),
          origin: z
            .string()
            .meta({ description: 'Origin.', examples: ['Marketplace'] })
            .exactOptional(),
          packageAttachment: z
            .object({
              packages: z
                .array(
                  z.object({
                    cfop: z
                      .string()
                      .meta({ description: 'Fiscal operation code.' })
                      .exactOptional(),
                    courier: z.string().meta({ description: 'Courier.' }).exactOptional(),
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
                      .meta({ description: 'Invoice number.' })
                      .exactOptional(),
                    invoiceUrl: z.string().meta({ description: 'Invoice URL.' }).exactOptional(),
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
                            .meta({ description: 'Item description.' })
                            .exactOptional(),
                          itemIndex: z
                            .int()
                            .meta({
                              description:
                                'Item index in reference to the position of the item in the `items` array.',
                            })
                            .exactOptional(),
                          price: z
                            .int()
                            .meta({ description: 'Item price in cents.' })
                            .exactOptional(),
                          quantity: z.int().meta({ description: 'Item quantity.' }).exactOptional(),
                          unitMultiplier: z
                            .number()
                            .meta({ description: 'Item unit multiplier.' })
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
                      .meta({ description: 'Tracking number.' })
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
          roundingError: z
            .int32()
            .meta({ description: 'Rounding error in cents.' })
            .exactOptional(),
          salesChannel: z
            .string()
            .meta({ description: 'Sales channel.', examples: ['1'] })
            .exactOptional(),
          sellerOrderId: z
            .string()
            .meta({ description: 'Seller order ID.', examples: ['00-v5195004lux-01'] })
            .exactOptional(),
          sellers: z
            .array(SellerSchema)
            .meta({ description: 'Array with sellers information.' })
            .exactOptional(),
          sequence: z
            .string()
            .meta({ description: 'Sequence number.', examples: ['502556'] })
            .exactOptional(),
          shippingData: ShippingDataSchema.exactOptional(),
          status: z
            .string()
            .meta({ description: 'Status in the order workflow.', examples: ['invoiced'] })
            .exactOptional(),
          statusDescription: z
            .string()
            .meta({
              description: 'Status description which is displayed on the Admin panel.',
              examples: ['Faturado'],
            })
            .exactOptional(),
          storePreferencesData: StorePreferencesDataSchema.exactOptional(),
          totals: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ description: "Order's total ID.", examples: ['Discounts'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: "Order's total name.", examples: ['Discount total.'] })
                  .exactOptional(),
                value: z
                  .int32()
                  .meta({ description: "Order's total value.", examples: [199] })
                  .exactOptional(),
              }),
            )
            .meta({ description: "Information on each of the order's totals." })
            .exactOptional(),
          value: z
            .int32()
            .meta({ description: 'Value in cents.', examples: [2499] })
            .exactOptional(),
        })
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdActionsStartHandling: t.procedure
    .input(z.object({ orderId: z.string().meta({ examples: ['70caf3941s6df1'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdCancel: t.procedure
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['70caf3941s6df1'] }),
        reason: z
          .string()
          .meta({
            description: 'Reason for cancelling the order.',
            examples: ['Unexpected stock shortage'],
          })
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdInvoices: t.procedure
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['70caf3941s6df1'] }),
        cfop: z
          .string()
          .meta({ description: 'Fiscal code used in Brazil.', examples: ['6.104'] })
          .exactOptional(),
        courier: z
          .string()
          .nullable()
          .meta({
            description:
              'The name of the carrier responsible for delivering the order.\n\r> This field should only be used when sending **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
          })
          .exactOptional(),
        extraValue: z
          .int()
          .meta({
            description:
              'Extra value in the invoice in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
            examples: [100],
          })
          .exactOptional(),
        invoiceKey: z.string().nullable().meta({ description: 'Invoice key.' }).exactOptional(),
        invoiceNumber: z
          .string()
          .meta({ description: 'Number that identifies the invoice.', examples: ['123456789'] }),
        invoiceUrl: z
          .string()
          .meta({
            description:
              'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
          })
          .exactOptional(),
        invoiceValue: z
          .string()
          .meta({
            description:
              'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
            examples: [2499],
          }),
        issuedDate: z
          .string()
          .meta({
            description: 'Issuance date of the invoice in ISO format.',
            examples: ['2020-07-15'],
          }),
        items: z
          .array(Item1Schema)
          .meta({ description: 'Array containing the SKUs that are being invoiced.' }),
        trackingNumber: z
          .string()
          .nullable()
          .meta({
            description:
              'Code that identifies the order tracking.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
          })
          .exactOptional(),
        trackingUrl: z
          .string()
          .nullable()
          .meta({
            description:
              'URL used to track the order.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of invoice. There are two possible values: `"Output"` and `"Input"`. The `"Output"` type should be used when the invoice you are sending is a selling invoice. The `"Input"` type should be used when you send a return invoice.',
            examples: ['Output'],
          }),
        volumes: z
          .int()
          .meta({ description: 'Number of volumes in the invoice.', examples: [3] })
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPayment: t.procedure
    .input(
      z.object({
        orderId: z.string().meta({ examples: ['70caf3941s6df1'] }),
        paymentId: z.string().meta({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
