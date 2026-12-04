import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        f_hasInputInvoice: v.optional(v.boolean(), false),
        f_creationDate: v.pipe(
          v.string(),
          v.description(
            'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
          ),
          v.metadata({
            examples: ['creationDate:[2021-11-01T00:00:00.000Z TO 2022-11-10T02:00:00.000Z]'],
          }),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of the page to be retrieved.'),
          v.metadata({ examples: [1] }),
        ),
        per_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of orders per page.'),
          v.metadata({ examples: [15] }),
        ),
        q: v.optional(
          v.pipe(
            v.string(),
            v.description('Full-text search for the orders.'),
            v.metadata({ examples: ['Postman Test'] }),
          ),
        ),
      }),
    )
    .output(ListOrdersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersPvtDocumentOrderId: t.procedure
    .input(
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })),
        reason: v.optional(v.pipe(v.string(), v.metadata({ examples: ['data-validation'] }))),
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
              v.metadata({ examples: ['ABC'] }),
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
              v.string(),
              v.description('User that approved the order, in case of manual approval.'),
              v.metadata({ examples: ['alex@store.com'] }),
            ),
            authorizedDate: v.pipe(
              v.string(),
              v.description('Date in which the order was authorized in UTC.'),
            ),
            callCenterOperatorData: v.pipe(
              v.nullable(v.string()),
              v.description('Call center operator data.'),
            ),
            cancelReason: v.pipe(
              v.string(),
              v.description('Reason for cancelation.'),
              v.metadata({ examples: ['Stock shortage.'] }),
            ),
            cancelledBy: v.pipe(
              v.string(),
              v.description('User that canceled the order.'),
              v.metadata({ examples: ['alex@store.com'] }),
            ),
            changesAttachment: ChangesAttachmentSchema,
            clientProfileData: ClientProfileDataSchema,
            commercialConditionData: v.pipe(
              v.nullable(v.string()),
              v.description('Commercial condition data.'),
            ),
            creationDate: v.pipe(
              v.string(),
              v.description('Creation date.'),
              v.metadata({ examples: ['2019-01-28T20:09:43+00:00'] }),
            ),
            customData: v.pipe(v.nullable(v.string()), v.description('Custom data.')),
            emailTracked: v.pipe(
              v.string(),
              v.description('Email tracked.'),
              v.metadata({ examples: ['clark.kent@example.com'] }),
            ),
            followUpEmail: v.pipe(v.string(), v.description('Follow up email.')),
            giftRegistryData: v.pipe(v.nullable(v.string()), v.description('Gift registry data.')),
            hostname: v.pipe(v.string(), v.description('Host name.')),
            invoiceData: v.pipe(
              v.nullable(v.object({})),
              v.description("Information pertinent to the order's invoice."),
            ),
            invoicedDate: v.pipe(
              v.string(),
              v.description('Date in which the order was invoiced in UTC.'),
            ),
            isCheckedIn: v.pipe(
              v.boolean(),
              v.description('Indicates whether client is checked in.'),
            ),
            isCompleted: v.pipe(
              v.boolean(),
              v.description('Indicates whether order is completed.'),
            ),
            items: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    additionalInfo: v.pipe(
                      v.partial(
                        v.object({
                          brandId: v.pipe(v.string(), v.description('Brand ID.')),
                          brandName: v.pipe(v.string(), v.description('Brand name.')),
                          dimension: v.pipe(v.string(), v.description('Dimension.')),
                          offeringInfo: v.pipe(v.string(), v.description('Offering information.')),
                          offeringType: v.pipe(v.string(), v.description('Offering type.')),
                          offeringTypeId: v.pipe(v.string(), v.description('Offering type ID.')),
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
                    ean: v.pipe(v.string(), v.description('European Article Number.')),
                    id: v.pipe(v.string(), v.description('ID.')),
                    imageUrl: v.pipe(v.string(), v.description('Image URL.')),
                    isGift: v.pipe(v.boolean(), v.description('Indicates whether item is a gift.')),
                    listPrice: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('List price in cents.'),
                    ),
                    manualPrice: v.pipe(
                      v.pipe(v.number(), v.integer()),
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
                      v.string(),
                      v.description('Parent assembly binding.'),
                    ),
                    parentItemIndex: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Parent item index.'),
                    ),
                    preSaleDate: v.pipe(v.string(), v.description('Presale date.')),
                    price: v.pipe(
                      v.pipe(v.number(), v.integer()),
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
                      v.string(),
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
                      v.pipe(v.number(), v.integer()),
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
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                      ),
                    ),
                    skuName: v.pipe(v.string(), v.description('SKU name.')),
                    tax: v.pipe(
                      v.pipe(v.number(), v.integer()),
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
            lastChange: v.pipe(
              v.string(),
              v.description('Date of last change.'),
              v.metadata({ examples: ['2019-02-06T20:46:11.7010747+00:00'] }),
            ),
            lastMessage: v.pipe(v.nullable(v.string()), v.description('Last message.')),
            marketingData: v.pipe(v.nullable(v.string()), v.description('Marketing data.')),
            marketplace: MarketplaceSchema,
            marketplaceItems: v.pipe(v.array(v.string()), v.description('Marketplace items.')),
            marketplaceOrderId: v.pipe(
              v.string(),
              v.description('ID of the order in the marketplace.'),
              v.metadata({ examples: ['ABC-v5195004lux-01'] }),
            ),
            marketplaceServicesEndpoint: v.pipe(
              v.string(),
              v.description('Marketplace endpoint for post purchase communication.'),
              v.metadata({ examples: ['http://oms.vtexinternal.com.br/api/oms?an=luxstore'] }),
            ),
            merchantName: v.pipe(
              v.string(),
              v.description('Merchant name.'),
              v.metadata({ examples: ['luxstore'] }),
            ),
            openTextField: v.pipe(v.nullable(v.string()), v.description('Open text field.')),
            orderFormId: v.pipe(
              v.string(),
              v.description('ID of the shopping cart from which the order was created.'),
            ),
            orderGroup: v.pipe(
              v.string(),
              v.description('Order group.'),
              v.metadata({ examples: ['00'] }),
            ),
            orderId: v.pipe(
              v.string(),
              v.description('Order ID.'),
              v.metadata({ examples: ['v5195004lux-01'] }),
            ),
            origin: v.pipe(
              v.string(),
              v.description('Origin.'),
              v.metadata({ examples: ['Marketplace'] }),
            ),
            packageAttachment: v.pipe(
              v.partial(
                v.object({
                  packages: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          cfop: v.pipe(v.string(), v.description('Fiscal operation code.')),
                          courier: v.pipe(v.string(), v.description('Courier.')),
                          courierStatus: v.pipe(v.string(), v.description('Courier status.')),
                          embeddedInvoice: v.pipe(
                            v.string(),
                            v.description('Embedded voice in XML.'),
                          ),
                          invoiceKey: v.pipe(v.string(), v.description('Invoice key.')),
                          invoiceNumber: v.pipe(v.string(), v.description('Invoice number.')),
                          invoiceUrl: v.pipe(v.string(), v.description('Invoice URL.')),
                          invoiceValue: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Invoice value in cents.'),
                          ),
                          issuanceDate: v.pipe(v.string(), v.description('Issuance date.')),
                          items: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  description: v.pipe(
                                    v.string(),
                                    v.description('Item description.'),
                                  ),
                                  itemIndex: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Item index in reference to the position of the item in the `items` array.',
                                    ),
                                  ),
                                  price: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Item price in cents.'),
                                  ),
                                  quantity: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Item quantity.'),
                                  ),
                                  unitMultiplier: v.pipe(
                                    v.number(),
                                    v.description('Item unit multiplier.'),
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
                          trackingNumber: v.pipe(v.string(), v.description('Tracking number.')),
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
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Rounding error in cents.'),
            ),
            salesChannel: v.pipe(
              v.string(),
              v.description('Sales channel.'),
              v.metadata({ examples: ['1'] }),
            ),
            sellerOrderId: v.pipe(
              v.string(),
              v.description('Seller order ID.'),
              v.metadata({ examples: ['00-v5195004lux-01'] }),
            ),
            sellers: v.pipe(
              v.array(SellerSchema),
              v.description('Array with sellers information.'),
            ),
            sequence: v.pipe(
              v.string(),
              v.description('Sequence number.'),
              v.metadata({ examples: ['502556'] }),
            ),
            shippingData: ShippingDataSchema,
            status: v.pipe(
              v.string(),
              v.description('Status in the order workflow.'),
              v.metadata({ examples: ['invoiced'] }),
            ),
            statusDescription: v.pipe(
              v.string(),
              v.description('Status description which is displayed on the Admin panel.'),
              v.metadata({ examples: ['Faturado'] }),
            ),
            storePreferencesData: StorePreferencesDataSchema,
            totals: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description("Order's total ID."),
                      v.metadata({ examples: ['Discounts'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description("Order's total name."),
                      v.metadata({ examples: ['Discount total.'] }),
                    ),
                    value: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description("Order's total value."),
                      v.metadata({ examples: [199] }),
                    ),
                  }),
                ),
              ),
              v.description("Information on each of the order's totals."),
            ),
            value: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Value in cents.'),
              v.metadata({ examples: [2499] }),
            ),
          }),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdActionsStartHandling: t.procedure
    .input(v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdCancel: t.procedure
    .input(
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })),
        reason: v.optional(
          v.pipe(
            v.string(),
            v.description('Reason for cancelling the order.'),
            v.metadata({ examples: ['Unexpected stock shortage'] }),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdInvoices: t.procedure
    .input(
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })),
        cfop: v.optional(
          v.pipe(
            v.string(),
            v.description('Fiscal code used in Brazil.'),
            v.metadata({ examples: ['6.104'] }),
          ),
        ),
        courier: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The name of the carrier responsible for delivering the order.\n\r> This field should only be used when sending **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
            ),
          ),
        ),
        extraValue: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Extra value in the invoice in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        invoiceKey: v.optional(v.pipe(v.nullable(v.string()), v.description('Invoice key.'))),
        invoiceNumber: v.pipe(
          v.string(),
          v.description('Number that identifies the invoice.'),
          v.metadata({ examples: ['123456789'] }),
        ),
        invoiceUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
            ),
          ),
        ),
        invoiceValue: v.pipe(
          v.string(),
          v.description(
            'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
          ),
          v.metadata({ examples: [2499] }),
        ),
        issuedDate: v.pipe(
          v.string(),
          v.description('Issuance date of the invoice in ISO format.'),
          v.metadata({ examples: ['2020-07-15'] }),
        ),
        items: v.pipe(
          v.array(Item1Schema),
          v.description('Array containing the SKUs that are being invoiced.'),
        ),
        trackingNumber: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Code that identifies the order tracking.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
            ),
          ),
        ),
        trackingUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'URL used to track the order.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
            ),
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of invoice. There are two possible values: `"Output"` and `"Input"`. The `"Output"` type should be used when the invoice you are sending is a selling invoice. The `"Input"` type should be used when you send a return invoice.',
          ),
          v.metadata({ examples: ['Output'] }),
        ),
        volumes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of volumes in the invoice.'),
            v.metadata({ examples: [3] }),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPayment: t.procedure
    .input(
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['70caf3941s6df1'] })),
        paymentId: v.pipe(v.string(), v.metadata({ examples: ['45hsfg5jkyu1384jdsfgh654sfgj1'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
