import { oc } from '@orpc/contract'
import * as z from 'zod'
import { UpdateorderFormconfigurationRequestSchema, WaitingTimeSchema } from './components'

export const contract = {
  postApiCheckoutPubGatewayCallbackOrderGroup: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/gatewayCallback/{orderGroup}',
      tags: ['Order placement'],
      summary: 'Process order',
      description:
        "Order processing callback request, which is made after an order's payment is approved.\n\r\n\r> This request has to be made until five minutes after the [Place order](https://developers.vtex.com/docs/api-reference/checkout-api#put-/api/checkout/pub/orders) or [Place order from existing cart](https://developers.vtex.com/docs/api-reference/checkout-api#post-/api/checkout/pub/orderForm/-orderFormId-/transaction) request has been made, or else, the order will not be processed.",
    })
    .input(z.object({ orderGroup: z.string().default('123456789') })),
  getApiCheckoutPubOrderForm: oc
    .route({
      method: 'GET',
      path: '/api/checkout/pub/orderForm',
      tags: ['Shopping cart'],
      summary: 'Get current or create a new cart',
      description:
        'You can use this request to get your current shopping cart information (`orderFormId`) or to create a new cart.\r\n\r\n**Important**: To create a new empty shopping cart you need to send this request with the query param `forceNewCart=true`.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` obtained in response is the identification code of the newly created cart.\n\r\n\r> This request has a time out of 45 seconds.',
    })
    .input(z.object({ forceNewCart: z.stringbool().default(true).exactOptional() })),
  getApiCheckoutPubOrderFormOrderFormId: oc
    .route({
      method: 'GET',
      path: '/api/checkout/pub/orderForm/{orderFormId}',
      tags: ['Shopping cart'],
      summary: 'Get cart information by ID',
      description:
        'Use this request to get all information associated to a given shopping  cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 45 seconds.',
    })
    .input(
      z.object({
        orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a'),
        refreshOutdatedData: z.stringbool().default(true).exactOptional(),
      }),
    ),
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesData: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/attachments/clientPreferencesData',
      tags: ['Cart attachments'],
      summary: 'Add client preferences',
      description:
        'Use this request to include client preferences information to a given shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
    })
    .input(
      z.object({
        orderFormId: z.string(),
        locale: z
          .string()
          .default('EN')
          .meta({ description: 'Locale chosen by the shopper. Determines website language.' })
          .exactOptional(),
        optinNewsLetter: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Indicates whether the shopper opted in to receive the store's news letter.",
          })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileData: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/attachments/clientProfileData',
      tags: ['Cart attachments'],
      summary: 'Add client profile',
      description:
        "Use this request to include client profile information to a given shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.\r\n\r\n>⚠️ The authentication of this endpoint can change depending on the customer context. If you are modifying information from a customer with a complete profile on the store, the response will return the customer's data masked. You can only access the customer data with an authenticated request.",
    })
    .input(
      z.object({
        orderFormId: z.string(),
        corporateDocument: z
          .string()
          .default('12345678000100')
          .meta({ description: 'Corporate document, if the customer is a legal entity.' })
          .exactOptional(),
        corporateName: z
          .string()
          .default('company-name')
          .meta({ description: 'Company name, if the customer is a legal entity.' })
          .exactOptional(),
        corporatePhone: z
          .string()
          .default('+551100988887777')
          .meta({ description: 'Corporate phone number, if the customer is a legal entity.' })
          .exactOptional(),
        document: z
          .string()
          .default('123456789')
          .meta({ description: 'Document number informed by the customer.' }),
        documentType: z
          .string()
          .default('cpf')
          .meta({ description: 'Type of the document informed by the customer.' }),
        email: z
          .string()
          .default('customer@examplemail.com')
          .meta({ description: "Customer's email address." }),
        firstName: z.string().default('first-name').meta({ description: "Customer's first name." }),
        isCorporate: z
          .boolean()
          .default(false)
          .meta({ description: '`true` if the customer is a legal entity.' })
          .exactOptional(),
        lastName: z.string().default('last-name').meta({ description: "Customer's last name." }),
        phone: z
          .string()
          .default('+55110988887777')
          .meta({ description: "Customer's phone number." })
          .exactOptional(),
        stateInscription: z
          .string()
          .default('12345678')
          .meta({ description: 'State inscription, if the customer is a legal entity.' })
          .exactOptional(),
        tradeName: z
          .string()
          .default('trade-name')
          .meta({ description: 'Trade name, if the customer is a legal entity.' })
          .exactOptional(),
      }),
    ),
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingData: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/attachments/marketingData',
      tags: ['Cart attachments'],
      summary: 'Add marketing data',
      description:
        'Use this request to include marketing information to a given shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
    })
    .input(
      z.object({
        orderFormId: z.string(),
        coupon: z
          .string()
          .default('free-shipping')
          .meta({
            description:
              'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
          })
          .exactOptional(),
        marketingTags: z
          .array(z.string())
          .default(['tag1', 'tag2'])
          .meta({ description: 'Marketing tags.' })
          .exactOptional(),
        utmCampaign: z
          .string()
          .default('Black friday')
          .meta({ description: 'UTM campaign' })
          .exactOptional(),
        utmMedium: z.string().default('CPC').meta({ description: 'UTM medium.' }).exactOptional(),
        utmSource: z
          .string()
          .default('Facebook')
          .meta({ description: 'UTM source.' })
          .exactOptional(),
        utmiCampaign: z
          .string()
          .default('utmi_campaign-exmaple')
          .meta({ description: 'utmi_campaign (internal utm)' })
          .exactOptional(),
        utmiPage: z
          .string()
          .default('utmi_page-example')
          .meta({ description: 'utmi_page (internal utm)' })
          .exactOptional(),
        utmiPart: z
          .string()
          .default('utmi_part-exmaple')
          .meta({ description: 'utmi_part (internal utm)' })
          .exactOptional(),
      }),
    ),
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextData: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/attachments/merchantContextData',
      tags: ['Cart attachments'],
      summary: 'Add merchant context data',
      description:
        'This endpoint is used for the merchant to add to the cart any relevant information that is related to the context of a specific order.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
    })
    .input(
      z.object({
        orderFormId: z.string(),
        salesAssociateData: z
          .object({
            salesAssociateId: z
              .string()
              .default('seller123')
              .meta({
                description:
                  'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Sales Associate information.' }),
      }),
    )
    .output(
      z.object({
        salesAssociateId: z
          .string()
          .meta({ description: 'Sales Associate (Seller) identification code.' })
          .exactOptional(),
      }),
    ),
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentData: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/attachments/paymentData',
      tags: ['Cart attachments'],
      summary: 'Add payment data',
      description:
        'Use this request to include payment information to a given shopping cart. The payment information attachment in the shopping cart does not determine the final order payment method in itself. However, it allows tha platform to update any relevant information that may be impacted by the payment method.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.',
    })
    .input(
      z.object({
        orderFormId: z.string(),
        payments: z
          .array(
            z.object({
              group: z
                .string()
                .default('bankInvoicePaymentGroup')
                .meta({ description: 'Payment system group.' })
                .exactOptional(),
              hasDefaultBillingAddress: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Indicates whether billing address for this payment is the default address.',
                })
                .exactOptional(),
              installments: z
                .int()
                .default(1)
                .meta({ description: 'Selected number of installments.' })
                .exactOptional(),
              installmentsInterestRate: z
                .number()
                .default(0)
                .meta({ description: "Installments' interest rate." })
                .exactOptional(),
              installmentsValue: z
                .int()
                .default(1)
                .meta({ description: 'Value of the installments.' })
                .exactOptional(),
              paymentSystem: z
                .int()
                .default(1)
                .meta({ description: 'Payment system ID.' })
                .exactOptional(),
              paymentSystemName: z
                .string()
                .default('Boleto Bancário')
                .meta({ description: 'Payment system name.' })
                .exactOptional(),
              referenceValue: z
                .int()
                .default(100)
                .meta({
                  description: 'Reference value used to calculate total order value with interest.',
                })
                .exactOptional(),
              value: z
                .int()
                .default(100)
                .meta({ description: 'Total value assigned to this payment.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Array with information on each payment chosen by the shopper.' })
          .exactOptional(),
      }),
    ),
  postApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingData: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/attachments/shippingData',
      tags: ['Cart attachments'],
      summary: 'Add shipping address and select delivery option',
      description:
        "Use this request to include shipping information and/or selected delivery option to a given shopping cart.\r\n\r\nTo add shipping addresses send the `selectedAddresses` array. For delivery option use the `logisticsInfo` array.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 12 seconds.\r\n\r\n>⚠️ The authentication of this endpoint can change depending on the customer context. If you are modifying information from a customer with a complete profile on the store, the response will return the customer's data masked. You can only access the customer data with an authenticated request.",
    })
    .input(
      z.object({
        orderFormId: z.string(),
        clearAddressIfPostalCodeNotFound: z
          .boolean()
          .meta({
            description:
              'This field should be sent as `false` to prevent the address information from being filled in automatically based on the `postalCode` information.',
            examples: [false],
          })
          .exactOptional(),
        logisticsInfo: z
          .array(
            z.object({
              itemIndex: z
                .int()
                .default(0)
                .meta({ description: 'Index of item in items array' })
                .exactOptional(),
              selectedDeliveryChannel: z
                .string()
                .default('delivery')
                .meta({
                  description:
                    'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                })
                .exactOptional(),
              selectedSla: z
                .string()
                .default('normal')
                .meta({ description: 'Selected SLA. For example, `"normal"` or `"express"`.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array with logistics information on each item of the `items` array in the `orderForm`.',
          })
          .exactOptional(),
        selectedAddresses: z
          .array(
            z.object({
              addressType: z
                .string()
                .meta({
                  description:
                    'Type of address. For example, `Residential` or `Pickup`, among others.',
                  examples: ['residential'],
                })
                .exactOptional(),
              city: z
                .string()
                .meta({
                  description: 'City of the shipping address.',
                  examples: ['Rio de Janeiro'],
                })
                .exactOptional(),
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
                })
                .exactOptional(),
              geoCoordinates: z
                .array(z.number().meta({ examples: [-47.924747467041016] }))
                .default([-47.924747467041016, -15.832582473754883])
                .meta({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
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
                })
                .exactOptional(),
              postalCode: z
                .string()
                .meta({ description: 'Postal Code.', examples: ['12345-000'] })
                .exactOptional(),
              receiverName: z
                .string()
                .meta({
                  description: 'Name of the person who is going to receive the order.',
                  examples: ['receiver-name'],
                })
                .exactOptional(),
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
                .meta({ description: 'State of the shipping address.', examples: ['RJ'] })
                .exactOptional(),
              street: z
                .string()
                .meta({
                  description: 'Street of the shipping address.',
                  examples: ['Praia de Botafogo'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of objects with addresses information.' })
          .exactOptional(),
      }),
    ),
  postApiCheckoutPubOrderFormOrderFormIdCoupons: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/coupons',
      tags: ['Shopping cart'],
      summary: 'Add coupons to the cart',
      description: 'Use this request to add coupons to a given shopping cart.',
    })
    .input(
      z.object({
        orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a'),
        text: z
          .string()
          .default('freeshipping')
          .meta({
            description:
              'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        allowManualPrice: z
          .boolean()
          .meta({ description: 'Permission to modify item price manually.' })
          .exactOptional(),
        availableAccounts: z
          .array(z.string())
          .meta({ description: 'Available accounts.' })
          .exactOptional(),
        availableAddresses: z
          .array(
            z.object({
              addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
              addressType: z.string().meta({ description: 'Address type.' }).exactOptional(),
              city: z.string().meta({ description: 'City of the address.' }).exactOptional(),
              complement: z
                .string()
                .nullable()
                .meta({ description: 'Complement to the address.' })
                .exactOptional(),
              country: z
                .string()
                .meta({ description: 'Country of the address. ISO three-letter code.' })
                .exactOptional(),
              geoCoordinates: z
                .array(z.number())
                .meta({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                })
                .exactOptional(),
              isDisposable: z
                .boolean()
                .meta({ description: 'Indicates whether address is disposable.' })
                .exactOptional(),
              neighborhood: z
                .string()
                .meta({ description: 'Neighborhood of the address.' })
                .exactOptional(),
              number: z.string().meta({ description: 'Number of the address.' }).exactOptional(),
              receiverName: z
                .string()
                .meta({ description: 'Name of the receiver.' })
                .exactOptional(),
              reference: z
                .string()
                .nullable()
                .meta({ description: 'Reference that may help in the location of the address.' })
                .exactOptional(),
              state: z.string().meta({ description: 'State of the address.' }).exactOptional(),
              street: z.string().meta({ description: 'Street of the address.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each available address.' })
          .exactOptional(),
        canEditData: z.boolean().meta({ description: 'Data can be edited.' }).exactOptional(),
        clientPreferencesData: z
          .object({
            locale: z
              .string()
              .meta({ description: "Client's locale. Examples: `pt-BR` and `en-US`." })
              .exactOptional(),
            optinNewsLetter: z
              .boolean()
              .meta({
                description: '`true` if the client opted to receive newsletter from the store.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'Object containing preferences from the client who placed the order.',
          })
          .exactOptional(),
        clientProfileData: z
          .object({
            corporateDocument: z
              .string()
              .nullable()
              .meta({ description: 'Corporate document, if the customer is a legal entity.' })
              .exactOptional(),
            corporateName: z
              .string()
              .nullable()
              .meta({ description: 'Company name, if the customer is a legal entity.' })
              .exactOptional(),
            corporatePhone: z
              .string()
              .nullable()
              .meta({ description: 'Corporate phone number, if the customer is a legal entity.' })
              .exactOptional(),
            customerClass: z
              .string()
              .nullable()
              .meta({ description: 'Customer class.' })
              .exactOptional(),
            document: z
              .string()
              .meta({ description: 'Document informed by the customer.' })
              .exactOptional(),
            documentType: z
              .string()
              .meta({ description: 'Type of the document informed by the customer.' })
              .exactOptional(),
            email: z.string().meta({ description: 'Email address.' }).exactOptional(),
            firstName: z.string().meta({ description: 'First name.' }).exactOptional(),
            isCorporate: z
              .boolean()
              .meta({ description: 'Indicates whether the customer is a legal entity.' })
              .exactOptional(),
            lastName: z.string().meta({ description: 'Last name.' }).exactOptional(),
            phone: z.string().meta({ description: 'Phone number.' }).exactOptional(),
            profileCompleteOnLoading: z
              .boolean()
              .meta({ description: 'Indicates whether profile is complete on loading.' })
              .exactOptional(),
            profileErrorOnLoading: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates whether profile presents error on loading.' })
              .exactOptional(),
            stateInscription: z
              .string()
              .nullable()
              .meta({ description: 'State inscription, if the customer is a legal entity.' })
              .exactOptional(),
            tradeName: z
              .string()
              .nullable()
              .meta({ description: 'Trade name, if the customer is a legal entity.' })
              .exactOptional(),
          })
          .meta({ description: "Customer's profile information." })
          .exactOptional(),
        commercialConditionData: z
          .object({})
          .nullable()
          .meta({ description: 'Object containing commercial condition information.' })
          .exactOptional(),
        customData: z
          .object({})
          .nullable()
          .meta({ description: 'Customer additional information.' })
          .exactOptional(),
        giftRegistryData: z
          .object({})
          .nullable()
          .meta({ description: 'Gift registry list information.' })
          .exactOptional(),
        hooksData: z
          .object({})
          .nullable()
          .meta({ description: 'Hooks information.' })
          .exactOptional(),
        ignoreProfileData: z
          .boolean()
          .meta({ description: 'Ignore customer profile data.' })
          .exactOptional(),
        invoiceData: z
          .object({})
          .nullable()
          .meta({ description: "Object containing information pertinent to the order's invoice." })
          .exactOptional(),
        isCheckedIn: z
          .boolean()
          .meta({ description: 'Indicates whether order is checked in.' })
          .exactOptional(),
        itemMetadata: z
          .object({
            items: z
              .array(
                z.object({
                  detailUrl: z.string().meta({ description: 'Detail URL.' }).exactOptional(),
                  ean: z
                    .string()
                    .nullable()
                    .meta({ description: 'European Article Number.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                  imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
                  name: z.string().meta({ description: 'Product name.' }).exactOptional(),
                  productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                  refId: z.string().meta({ description: 'Ref ID.' }).exactOptional(),
                  seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                  skuName: z.string().meta({ description: 'SKU name.' }).exactOptional(),
                }),
              )
              .meta({
                description: 'List of objects containing metadata on each item in the order.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Item metadata.' })
          .exactOptional(),
        items: z
          .array(
            z.object({
              additionalInfo: z
                .object({
                  brandId: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                  brandName: z.string().meta({ description: 'Brand name.' }).exactOptional(),
                  dimension: z
                    .string()
                    .nullable()
                    .meta({ description: 'Dimension.' })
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
                    name: z.string().meta({ description: 'Service name.' }).exactOptional(),
                    price: z.int().meta({ description: 'Service price in cents.' }).exactOptional(),
                    type: z.string().meta({ description: 'Service type.' }).exactOptional(),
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
              id: z.string().meta({ description: 'ID of the item.' }).exactOptional(),
              imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
              isGift: z
                .boolean()
                .meta({ description: 'Indicates whether item is a gift.' })
                .exactOptional(),
              listPrice: z.int().meta({ description: 'List price in cents.' }).exactOptional(),
              manualPrice: z
                .int()
                .nullable()
                .meta({ description: 'Manual price in cents.' })
                .exactOptional(),
              manualPriceAppliedBy: z
                .string()
                .nullable()
                .meta({ description: 'User that applied the manual price, if that is the case.' })
                .exactOptional(),
              manufacturerCode: z
                .string()
                .nullable()
                .meta({ description: 'Manufacturer code.' })
                .exactOptional(),
              measurementUnit: z.string().meta({ description: 'Measurement unit' }).exactOptional(),
              modalType: z.string().nullable().meta({ description: 'Modal type.' }).exactOptional(),
              name: z.string().meta({ description: 'Product name.' }).exactOptional(),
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
              price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
              priceDefinition: z
                .object({
                  calculatedSellingPrice: z
                    .int()
                    .meta({ description: "Item's calculated unitary selling price in cents." })
                    .exactOptional(),
                  sellingPrices: z
                    .array(
                      z.object({
                        quantity: z
                          .int()
                          .meta({
                            description:
                              'Rounding quantity, meaning how many items are rounded to this value.',
                          })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({ description: 'Value in cents for that specific rounding.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                    })
                    .exactOptional(),
                  total: z
                    .int()
                    .meta({ description: 'Total value for all units of the item in cents.' })
                    .exactOptional(),
                })
                .meta({ description: 'Price information for all units of a specific item.' })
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
                    name: z.string().meta({ description: 'Price tag name.' }).exactOptional(),
                    rawValue: z.int().meta({ description: 'Price tag raw value.' }).exactOptional(),
                    value: z.int().meta({ description: 'Price tag value.' }).exactOptional(),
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
                  description: 'Object, where each field is an ID from `productCategoryIds`.',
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
              rewardValue: z.int().meta({ description: 'Reward value in cents.' }).exactOptional(),
              seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
              sellerChain: z
                .array(z.string().meta({ description: 'Seller.' }))
                .meta({
                  description:
                    'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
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
              uniqueId: z.string().meta({ description: 'Unique ID.' }).exactOptional(),
              unitMultiplier: z.int().meta({ description: 'Unit multiplier' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each item in the order.' })
          .exactOptional(),
        itemsOrdination: z
          .object({
            ascending: z
              .boolean()
              .meta({ description: 'Indicates whether the ordering is ascending.' })
              .exactOptional(),
            criteria: z
              .string()
              .meta({ description: 'Criteria adopted to order the items in the list.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Object containing information about the ordering of items within the orderForm.',
          })
          .exactOptional(),
        loggedIn: z
          .boolean()
          .meta({ description: 'Indicates whether the user is logged into the store.' })
          .exactOptional(),
        marketingData: z
          .object({
            coupon: z
              .string()
              .default('free-shipping')
              .meta({
                description:
                  'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
              })
              .exactOptional(),
            utmCampaign: z
              .string()
              .nullable()
              .default('Black friday')
              .meta({ description: 'UTM campaign.' })
              .exactOptional(),
            utmMedium: z
              .string()
              .nullable()
              .default('CPC')
              .meta({ description: 'UTM medium.' })
              .exactOptional(),
            utmSource: z
              .string()
              .nullable()
              .default('Facebook')
              .meta({ description: 'UTM source.' })
              .exactOptional(),
            utmiCampaign: z
              .string()
              .nullable()
              .default('utmi_campaign-exmaple')
              .meta({ description: 'utmi_campaign (internal utm).' })
              .exactOptional(),
            utmiPage: z
              .string()
              .nullable()
              .default('utmi_page-example')
              .meta({ description: 'utmi_page (internal utm).' })
              .exactOptional(),
            utmiPart: z
              .string()
              .nullable()
              .default('utmi_part-exmaple')
              .meta({ description: 'utmi_part (internal utm).' })
              .exactOptional(),
          })
          .meta({
            description:
              'Object containIng promotion data such as coupon tracking information and internal or external UTMs.',
          })
          .exactOptional(),
        messages: z
          .array(z.any())
          .meta({
            description:
              'Array containing an object for each message generated by our servers while processing the request.',
          })
          .exactOptional(),
        openTextField: z
          .string()
          .nullable()
          .default('open-text-example')
          .meta({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
          })
          .exactOptional(),
        orderFormId: z
          .string()
          .meta({ description: 'ID of the orderForm corresponding to a specific cart.' })
          .exactOptional(),
        paymentData: z
          .object({
            giftCards: z
              .array(
                z.object({
                  balance: z
                    .int()
                    .meta({ description: 'Gift card balance in cents.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Gift card ID.' }).exactOptional(),
                  inUse: z
                    .boolean()
                    .meta({ description: 'Indicates whether gift card is in use.' })
                    .exactOptional(),
                  isSpecialCard: z
                    .boolean()
                    .meta({ description: 'Indicates whether gift card is special.' })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Gift card name.' }).exactOptional(),
                  redemptionCode: z
                    .string()
                    .meta({ description: 'Gift card redemption code.' })
                    .exactOptional(),
                  value: z.int().meta({ description: 'Gift card value in cents.' }).exactOptional(),
                }),
              )
              .meta({ description: 'Gift card information, if it applies to the order.' })
              .exactOptional(),
            transactions: z
              .array(
                z.object({
                  isActive: z
                    .boolean()
                    .meta({ description: 'Indicates whether transaction is active.' })
                    .exactOptional(),
                  merchantName: z.string().meta({ description: 'Merchant name.' }).exactOptional(),
                  payments: z
                    .array(
                      z.object({
                        accountId: z.string().meta({ description: 'Account ID.' }).exactOptional(),
                        bin: z.string().meta({ description: 'Bin.' }).exactOptional(),
                        installments: z
                          .int()
                          .meta({ description: 'Number of installments.' })
                          .exactOptional(),
                        paymentSystem: z
                          .string()
                          .meta({ description: 'Payment system.' })
                          .exactOptional(),
                        referenceValue: z
                          .int()
                          .meta({
                            description:
                              'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                          })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({
                            description:
                              'Value including interest, in case it applies. Displayed in cents.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Information on each payment.' })
                    .exactOptional(),
                  sharedTransaction: z
                    .boolean()
                    .meta({ description: 'Indicates whather transaction is shared.' })
                    .exactOptional(),
                  transactionId: z
                    .string()
                    .meta({ description: 'Transaction ID.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information on each transaction pertinent to the order.' })
              .exactOptional(),
          })
          .meta({ description: "Information on the order's payment." })
          .exactOptional(),
        profileProvider: z.string().meta({ description: 'Profile provider.' }).exactOptional(),
        ratesAndBenefitsData: z
          .object({
            rateAndBenefitsIdentifiers: z
              .array(z.string())
              .meta({ description: 'List with rates and benefits identifiers.' })
              .exactOptional(),
            teaser: z
              .array(z.string())
              .meta({ description: 'List with rates and benefits teasers.' })
              .exactOptional(),
          })
          .meta({ description: 'Information on rates and benefits that apply to the order.' })
          .exactOptional(),
        salesChannel: z
          .string()
          .meta({
            description: 'Attribute created by the seller, in their VTEX store configuration.',
          })
          .exactOptional(),
        selectableGifts: z
          .array(z.any())
          .meta({ description: 'Array containing the data of the item selected as a gift.' })
          .exactOptional(),
        sellers: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Seller ID.' }).exactOptional(),
              logo: z.string().nullable().meta({ description: 'Seller logo.' }).exactOptional(),
              name: z.string().meta({ description: 'Seller name.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each seller.' })
          .exactOptional(),
        shippingData: z
          .object({
            address: z
              .object({
                addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                addressType: z
                  .string()
                  .meta({ description: 'Type of address. For example, `Residential` or `Pickup`.' })
                  .exactOptional(),
                city: z
                  .string()
                  .meta({ description: 'City of the shipping address.' })
                  .exactOptional(),
                complement: z
                  .string()
                  .nullable()
                  .meta({ description: 'Complement to the shipping address, in case it applies.' })
                  .exactOptional(),
                country: z
                  .string()
                  .meta({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  })
                  .exactOptional(),
                geoCoordinates: z
                  .array(z.number())
                  .meta({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  })
                  .exactOptional(),
                isDisposable: z
                  .boolean()
                  .meta({ description: 'Indicates whether address is disposable.' })
                  .exactOptional(),
                neighborhood: z
                  .string()
                  .meta({ description: 'Neighborhood of the shipping address.' })
                  .exactOptional(),
                number: z
                  .string()
                  .meta({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  })
                  .exactOptional(),
                postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                receiverName: z
                  .string()
                  .meta({ description: 'Name of the person who is going to receive the order.' })
                  .exactOptional(),
                reference: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .meta({ description: 'State of the shipping address.' })
                  .exactOptional(),
                street: z
                  .string()
                  .meta({ description: 'Street of the shipping address.' })
                  .exactOptional(),
              })
              .meta({ description: 'Address information.' })
              .exactOptional(),
            availableAddresses: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  addressType: z
                    .string()
                    .meta({
                      description: 'Type of address. For example, `Residential` or `Pickup`.',
                    })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ description: 'City of the shipping address.' })
                    .exactOptional(),
                  complement: z
                    .string()
                    .meta({
                      description: 'Complement to the shipping address, in case it applies.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    })
                    .exactOptional(),
                  geoCoordinates: z
                    .array(z.number())
                    .meta({
                      description:
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                    })
                    .exactOptional(),
                  isDisposable: z
                    .boolean()
                    .meta({ description: 'Indicates whether address is disposable.' })
                    .exactOptional(),
                  neighborhood: z
                    .string()
                    .meta({ description: 'Neighborhood of the shipping address.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                    })
                    .exactOptional(),
                  postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                  receiverName: z
                    .string()
                    .meta({ description: 'Name of the person who is going to receive the order.' })
                    .exactOptional(),
                  reference: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: 'State of the shipping address.' })
                    .exactOptional(),
                  street: z
                    .string()
                    .meta({ description: 'Street of the shipping address.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array with information on the available addresses for the order.',
              })
              .exactOptional(),
            logisticsInfo: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  deliveryChannels: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Delivery channel ID.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of available delivery channels.' })
                    .exactOptional(),
                  itemId: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                  itemIndex: z
                    .int()
                    .meta({
                      description:
                        'Index corresponding to the position of the object in the `items` array.',
                    })
                    .exactOptional(),
                  selectedDeliveryChannel: z
                    .string()
                    .meta({ description: 'Delivery channel selected by the customer.' })
                    .exactOptional(),
                  selectedSla: z
                    .string()
                    .meta({ description: 'SLA selected by the customer.' })
                    .exactOptional(),
                  shipsTo: z
                    .array(z.string().meta({ description: 'Three letter country code.' }))
                    .meta({ description: 'List of countries that the item may be shipped to.' })
                    .exactOptional(),
                  slas: z
                    .array(
                      z.object({
                        deliveryChannel: z
                          .string()
                          .meta({ description: 'Delivery channel.' })
                          .exactOptional(),
                        deliveryIds: z
                          .array(
                            z.object({
                              courierId: z
                                .string()
                                .meta({ description: 'Courier ID.' })
                                .exactOptional(),
                              courierName: z
                                .string()
                                .meta({ description: 'Courier name.' })
                                .exactOptional(),
                              dockId: z
                                .string()
                                .meta({ description: 'Warehouse ID.' })
                                .exactOptional(),
                              quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                              warehouseId: z
                                .string()
                                .meta({ description: 'Warehouse ID.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Information on each delivery ID.' })
                          .exactOptional(),
                        id: z.string().meta({ description: 'SLA ID.' }).exactOptional(),
                        listPrice: z
                          .int()
                          .meta({ description: 'List price in cents.' })
                          .exactOptional(),
                        lockTTL: z
                          .string()
                          .meta({ description: 'Estimate date of delivery.' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'SLA name.' }).exactOptional(),
                        pickupDistance: z
                          .int()
                          .meta({ description: 'Pickup point distance.' })
                          .exactOptional(),
                        pickupPointId: z
                          .string()
                          .nullable()
                          .meta({ description: 'Pickup point ID.' })
                          .exactOptional(),
                        pickupStoreInfo: z
                          .object({
                            additionalInfo: z
                              .string()
                              .nullable()
                              .meta({ description: 'Additional information.' })
                              .exactOptional(),
                            address: z
                              .object({
                                addressType: z
                                  .string()
                                  .meta({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  })
                                  .exactOptional(),
                                city: z
                                  .string()
                                  .meta({ description: 'City of the shipping address.' })
                                  .exactOptional(),
                                complement: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  })
                                  .exactOptional(),
                                country: z
                                  .string()
                                  .meta({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  })
                                  .exactOptional(),
                                geoCoordinates: z
                                  .array(z.number())
                                  .meta({
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  })
                                  .exactOptional(),
                                neighborhood: z
                                  .string()
                                  .meta({ description: 'Neighborhood of the shipping address.' })
                                  .exactOptional(),
                                number: z
                                  .string()
                                  .meta({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  })
                                  .exactOptional(),
                                postalCode: z
                                  .string()
                                  .meta({ description: 'Postal code.' })
                                  .exactOptional(),
                                reference: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  })
                                  .exactOptional(),
                                state: z
                                  .string()
                                  .meta({ description: 'State of the shipping address.' })
                                  .exactOptional(),
                                street: z
                                  .string()
                                  .meta({ description: 'Street of the shipping address.' })
                                  .exactOptional(),
                              })
                              .nullable()
                              .meta({ description: 'Address information.' })
                              .exactOptional(),
                            dockId: z
                              .string()
                              .nullable()
                              .meta({ description: 'Corresponding dock ID.' })
                              .exactOptional(),
                            friendlyName: z
                              .string()
                              .nullable()
                              .meta({ description: 'Friendly name.' })
                              .exactOptional(),
                            isPickupStore: z
                              .boolean()
                              .meta({ description: 'Indicates whether it is the pickup store.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Information on the pickup store.' })
                          .exactOptional(),
                        polygonName: z
                          .string()
                          .nullable()
                          .meta({ description: 'Polygon name.' })
                          .exactOptional(),
                        price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                        shippingEstimate: z
                          .string()
                          .meta({
                            description:
                              'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                          })
                          .exactOptional(),
                        shippingEstimateDate: z
                          .string()
                          .nullable()
                          .meta({ description: 'Shipping estimate date.' })
                          .exactOptional(),
                        tax: z.int().meta({ description: 'Tax in cents.' }).exactOptional(),
                        transitTime: z
                          .string()
                          .meta({
                            description:
                              'Transit time. For instance, "three business days" is represented `3bd`.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Information on available SLAs.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
              })
              .exactOptional(),
            selectedAddresses: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  addressType: z
                    .string()
                    .meta({
                      description: 'Type of address. For example, `Residential` or `Pickup`.',
                    })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ description: 'City of the shipping address.' })
                    .exactOptional(),
                  complement: z
                    .string()
                    .meta({
                      description: 'Complement to the shipping address, in case it applies.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    })
                    .exactOptional(),
                  geoCoordinates: z
                    .array(z.number())
                    .meta({
                      description:
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                    })
                    .exactOptional(),
                  isDisposable: z
                    .boolean()
                    .meta({ description: 'Indicates whether address is disposable.' })
                    .exactOptional(),
                  neighborhood: z
                    .string()
                    .meta({ description: 'Neighborhood of the shipping address.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                    })
                    .exactOptional(),
                  postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                  receiverName: z
                    .string()
                    .meta({ description: 'Name of the person who is going to receive the order.' })
                    .exactOptional(),
                  reference: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: 'State of the shipping address.' })
                    .exactOptional(),
                  street: z
                    .string()
                    .meta({ description: 'Street of the shipping address.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array with information on the selected addresses for the order.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Shipping information pertinent to the order.' })
          .exactOptional(),
        storeId: z.string().nullable().meta({ description: 'ID of the store.' }).exactOptional(),
        storePreferencesData: z
          .object({})
          .meta({
            description:
              "Object containing data from the store's configuration (stored in VTEX's License Manager).",
          })
          .exactOptional(),
        subscriptionData: z
          .object({})
          .nullable()
          .meta({ description: 'Subscription information.' })
          .exactOptional(),
        totalizers: z
          .array(z.any())
          .meta({
            description:
              'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
          })
          .exactOptional(),
        userProfileId: z
          .string()
          .meta({ description: 'Unique ID associated with the customer profile.' })
          .exactOptional(),
        userType: z.string().nullable().meta({ description: 'User type.' }).exactOptional(),
        value: z
          .int()
          .meta({
            description:
              'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
          })
          .exactOptional(),
      }),
    ),
  putApiCheckoutPubOrderFormOrderFormIdCustomDataAppId: oc
    .route({
      method: 'PUT',
      path: '/api/checkout/pub/orderForm/{orderFormId}/customData/{appId}',
      tags: ['Custom data'],
      summary: 'Set multiple custom field values',
      description:
        'Your account may create `apps`, which contain custom fields, through the [Update orderForm configuration](https://developers.vtex.com/reference/configuration#updateorderformconfiguration) request. The values of these custom fields can then be updated by this request.\n\r\n\rTo do that, you need to inform the ID of the app you created with the configuration API (`appId`).\n\r\n\rIn the body of the request, for each field created in this app (`appFieldName`) you will inform a value (`appFieldValue`).\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.',
    })
    .input(z.object({ orderFormId: z.string(), appId: z.string() }))
    .output(z.any()),
  putApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldName: oc
    .route({
      method: 'PUT',
      path: '/api/checkout/pub/orderForm/{orderFormId}/customData/{appId}/{appFieldName}',
      tags: ['Custom data'],
      summary: 'Set single custom field value',
      description:
        'Your account may create `apps`, which contain custom fields, through the [Update orderForm configuration](https://developers.vtex.com/reference#updateorderformconfiguration) request. The value of a specific custom field can then be updated by this request.\n\r\n\rTo do that, you need to inform in the URL the ID of the app you created with the configuration API (`appId`).\n\r\n\rIn the body of the request, you will inform the new value (`appFieldValue`, passed through the body) of the specific field created in this app (identified by the `appFieldName` parameter, passed through the URL).\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.',
    })
    .input(
      z.object({
        orderFormId: z.string(),
        appId: z.string(),
        appFieldName: z.string(),
        value: z
          .string()
          .meta({ description: 'The value you want to set to the specified field.' }),
      }),
    ),
  deleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldName: oc
    .route({
      method: 'DELETE',
      path: '/api/checkout/pub/orderForm/{orderFormId}/customData/{appId}/{appFieldName}',
      tags: ['Custom data'],
      summary: 'Remove single custom field value',
      description:
        'Your account may create `apps`, which contain custom fields, through the [Update orderForm configuration](https://developers.vtex.com/reference#updateorderformconfiguration) request. The value of a specific custom field can be removed by this request.\n\r\n\rTo do that, you need to inform in the URL the ID of the app you created with the configuration API (`appId`).\n\r\n\rYou also need to iform the specific field created in this app (identified by the `appFieldName` parameter, also passed through the URL) whose value you want to remove.',
    })
    .input(z.object({ orderFormId: z.string(), appId: z.string(), appFieldName: z.string() })),
  getApiCheckoutPubOrderFormOrderFormIdInstallments: oc
    .route({
      method: 'GET',
      path: '/api/checkout/pub/orderForm/{orderFormId}/installments',
      tags: ['Shopping cart'],
      summary: 'Cart installments',
      description:
        'Retrieves possible amount of installments and respective values for a given cart with a given payment method.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\rThis endpoint can be used to get the installment options for only one payment method at a time.\n\r\n\rThis endpoint should be called only after the selected `orderForm` already has a `paymentData`.',
    })
    .input(
      z.object({
        orderFormId: z.string(),
        paymentSystem: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  postApiCheckoutPubOrderFormOrderFormIdItems: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/items',
      tags: ['Shopping cart'],
      summary: 'Add cart items',
      description:
        'Use this request to add a new item to the shopping cart.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 45 seconds.',
    })
    .input(
      z.object({
        orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a'),
        allowedOutdatedData: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .default(['paymentData'])
          .exactOptional(),
        orderItems: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ description: 'The ID of the SKU in VTEX platform.', examples: ['2005'] }),
              index: z
                .int()
                .meta({ description: 'The position of the item in the array.', examples: [0] }),
              price: z
                .int()
                .meta({
                  description:
                    'Price of the item in cents. Send this value in case you want to make a bulk price change.',
                  examples: [1099],
                })
                .exactOptional(),
              quantity: z
                .int32()
                .meta({
                  description: 'The quantity of the item (SKU) in the cart.',
                  examples: [3],
                }),
              seller: z
                .string()
                .meta({ description: 'The seller responsible for the SKU.', examples: ['1'] }),
            }),
          )
          .meta({
            description:
              'Array containing the cart items. Each object inside this array corresponds to a different item.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        allowManualPrice: z
          .boolean()
          .meta({ description: 'Permission to modify item price manually.' })
          .exactOptional(),
        availableAccounts: z
          .array(z.string())
          .meta({ description: 'Available accounts.' })
          .exactOptional(),
        availableAddresses: z
          .array(
            z.object({
              addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
              addressType: z.string().meta({ description: 'Address type.' }).exactOptional(),
              city: z.string().meta({ description: 'City of the address.' }).exactOptional(),
              complement: z
                .string()
                .nullable()
                .meta({ description: 'Complement to the address.' })
                .exactOptional(),
              country: z
                .string()
                .meta({ description: 'Country of the address. ISO three-letter code.' })
                .exactOptional(),
              geoCoordinates: z
                .array(z.number())
                .meta({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                })
                .exactOptional(),
              isDisposable: z
                .boolean()
                .meta({ description: 'Indicates whether address is disposable.' })
                .exactOptional(),
              neighborhood: z
                .string()
                .meta({ description: 'Neighborhood of the address.' })
                .exactOptional(),
              number: z.string().meta({ description: 'Number of the address.' }).exactOptional(),
              receiverName: z
                .string()
                .meta({ description: 'Name of the receiver.' })
                .exactOptional(),
              reference: z
                .string()
                .nullable()
                .meta({ description: 'Reference that may help in the location of the address.' })
                .exactOptional(),
              state: z.string().meta({ description: 'State of the address.' }).exactOptional(),
              street: z.string().meta({ description: 'Street of the address.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each available address.' })
          .exactOptional(),
        canEditData: z.boolean().meta({ description: 'Data can be edited.' }).exactOptional(),
        clientPreferencesData: z
          .object({
            locale: z
              .string()
              .meta({ description: "Client's locale. Examples: `pt-BR` and `en-US`." })
              .exactOptional(),
            optinNewsLetter: z
              .boolean()
              .default(false)
              .meta({
                description: '`true` if the client opted to receive newsletter from the store.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'Object containing preferences from the client who placed the order.',
          })
          .exactOptional(),
        clientProfileData: z
          .object({
            corporateDocument: z
              .string()
              .nullable()
              .meta({ description: 'Corporate document, if the customer is a legal entity.' })
              .exactOptional(),
            corporateName: z
              .string()
              .nullable()
              .meta({ description: 'Company name, if the customer is a legal entity.' })
              .exactOptional(),
            corporatePhone: z
              .string()
              .nullable()
              .meta({ description: 'Corporate phone number, if the customer is a legal entity.' })
              .exactOptional(),
            customerClass: z
              .string()
              .nullable()
              .meta({ description: 'Customer class.' })
              .exactOptional(),
            document: z
              .string()
              .meta({ description: 'Document informed by the customer.' })
              .exactOptional(),
            documentType: z
              .string()
              .meta({ description: 'Type of the document informed by the customer.' })
              .exactOptional(),
            email: z.string().meta({ description: 'Email address.' }).exactOptional(),
            firstName: z.string().meta({ description: 'First name.' }).exactOptional(),
            isCorporate: z
              .boolean()
              .meta({ description: 'Indicates whether the customer is a legal entity.' })
              .exactOptional(),
            lastName: z.string().meta({ description: 'Last name.' }).exactOptional(),
            phone: z.string().meta({ description: 'Phone number.' }).exactOptional(),
            profileCompleteOnLoading: z
              .boolean()
              .meta({ description: 'Indicates whether profile is complete on loading.' })
              .exactOptional(),
            profileErrorOnLoading: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates whether profile presents error on loading.' })
              .exactOptional(),
            stateInscription: z
              .string()
              .nullable()
              .meta({ description: 'State inscription, if the customer is a legal entity.' })
              .exactOptional(),
            tradeName: z
              .string()
              .nullable()
              .meta({ description: 'Trade name, if the customer is a legal entity.' })
              .exactOptional(),
          })
          .meta({ description: "Customer's profile information." })
          .exactOptional(),
        commercialConditionData: z
          .object({})
          .nullable()
          .meta({ description: 'Object containing commercial condition information.' })
          .exactOptional(),
        customData: z
          .object({})
          .nullable()
          .meta({ description: 'Customer additional information.' })
          .exactOptional(),
        giftRegistryData: z
          .object({})
          .nullable()
          .meta({ description: 'Gift registry list information.' })
          .exactOptional(),
        hooksData: z
          .object({})
          .nullable()
          .meta({ description: 'Hooks information.' })
          .exactOptional(),
        ignoreProfileData: z
          .boolean()
          .meta({ description: 'Ignore customer profile data.' })
          .exactOptional(),
        invoiceData: z
          .object({})
          .nullable()
          .meta({ description: "Object containing information pertinent to the order's invoice." })
          .exactOptional(),
        isCheckedIn: z
          .boolean()
          .meta({ description: 'Indicates whether order is checked in.' })
          .exactOptional(),
        itemMetadata: z
          .object({
            items: z
              .array(
                z.object({
                  detailUrl: z.string().meta({ description: 'Detail URL.' }).exactOptional(),
                  ean: z
                    .string()
                    .nullable()
                    .meta({ description: 'European Article Number.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                  imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
                  name: z.string().meta({ description: 'Product name.' }).exactOptional(),
                  productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                  refId: z.string().meta({ description: 'Ref ID.' }).exactOptional(),
                  seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                  skuName: z.string().meta({ description: 'SKU name.' }).exactOptional(),
                }),
              )
              .meta({
                description: 'List of objects containing metadata on each item in the order.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Item metadata.' })
          .exactOptional(),
        items: z
          .array(
            z.object({
              additionalInfo: z
                .object({
                  brandId: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                  brandName: z.string().meta({ description: 'Brand name.' }).exactOptional(),
                  dimension: z
                    .string()
                    .nullable()
                    .meta({ description: 'Dimension.' })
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
              availability: z.string().meta({ description: 'Availability.' }).exactOptional(),
              bundleItems: z
                .array(
                  z.object({
                    id: z.int().meta({ description: 'Service identifier.' }).exactOptional(),
                    name: z.string().meta({ description: 'Service name.' }).exactOptional(),
                    price: z.int().meta({ description: 'Service price in cents.' }).exactOptional(),
                    type: z.string().meta({ description: 'Service type.' }).exactOptional(),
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
              id: z.string().meta({ description: 'ID of the item.' }).exactOptional(),
              imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
              isGift: z
                .boolean()
                .meta({ description: 'Indicates whether item is a gift.' })
                .exactOptional(),
              listPrice: z.int().meta({ description: 'List price in cents.' }).exactOptional(),
              manualPrice: z
                .int()
                .nullable()
                .meta({ description: 'Manual price in cents.' })
                .exactOptional(),
              manualPriceAppliedBy: z
                .string()
                .nullable()
                .meta({ description: 'User that applied the manual price, if that is the case.' })
                .exactOptional(),
              manufacturerCode: z
                .string()
                .nullable()
                .meta({ description: 'Manufacturer code.' })
                .exactOptional(),
              measurementUnit: z
                .string()
                .meta({ description: 'Measurement unit.' })
                .exactOptional(),
              modalType: z.string().nullable().meta({ description: 'Modal type.' }).exactOptional(),
              name: z.string().meta({ description: 'Product name.' }).exactOptional(),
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
              price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
              priceDefinition: z
                .object({
                  calculatedSellingPrice: z
                    .int()
                    .meta({ description: "Item's calculated unitary selling price in cents." })
                    .exactOptional(),
                  sellingPrices: z
                    .array(
                      z.object({
                        quantity: z
                          .int()
                          .meta({
                            description:
                              'Rounding quantity, meaning how many items are rounded to this value.',
                          })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({ description: 'Value in cents for that specific rounding.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                    })
                    .exactOptional(),
                  total: z
                    .int()
                    .meta({ description: 'Total value for all units of the item in cents.' })
                    .exactOptional(),
                })
                .meta({ description: 'Price information for all units of a specific item.' })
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
                    name: z.string().meta({ description: 'Price tag name.' }).exactOptional(),
                    rawValue: z.int().meta({ description: 'Price tag raw value.' }).exactOptional(),
                    value: z.int().meta({ description: 'Price tag value.' }).exactOptional(),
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
                  description: 'Object, where each field is an ID from `productCategoryIds`.',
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
              rewardValue: z.int().meta({ description: 'Reward value in cents.' }).exactOptional(),
              seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
              sellerChain: z
                .array(z.string().meta({ description: 'Seller.' }))
                .meta({
                  description:
                    'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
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
              uniqueId: z.string().meta({ description: 'Unique ID.' }).exactOptional(),
              unitMultiplier: z.int().meta({ description: 'Unit multiplier.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each item in the order.' })
          .exactOptional(),
        itemsOrdination: z
          .object({
            ascending: z
              .boolean()
              .meta({ description: 'Indicates whether the ordering is ascending.' })
              .exactOptional(),
            criteria: z
              .string()
              .meta({ description: 'Criteria adopted to order the items in the list.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Object containing information about the ordering of items within the orderForm.',
          })
          .exactOptional(),
        loggedIn: z
          .boolean()
          .meta({ description: 'Indicates whether the user is logged into the store.' })
          .exactOptional(),
        marketingData: z
          .object({
            coupon: z
              .string()
              .default('free-shipping')
              .meta({
                description:
                  'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
              })
              .exactOptional(),
            utmCampaign: z
              .string()
              .default('Black friday')
              .meta({ description: 'UTM campaign' })
              .exactOptional(),
            utmMedium: z
              .string()
              .default('CPC')
              .meta({ description: 'UTM medium.' })
              .exactOptional(),
            utmSource: z
              .string()
              .default('Facebook')
              .meta({ description: 'UTM source.' })
              .exactOptional(),
            utmiCampaign: z
              .string()
              .nullable()
              .default('utmi_campaign-example')
              .meta({ description: 'utmi_campaign (internal utm).' })
              .exactOptional(),
            utmiPage: z
              .string()
              .nullable()
              .default('utmi_page-example')
              .meta({ description: 'utmi_page (internal utm).' })
              .exactOptional(),
            utmiPart: z
              .string()
              .nullable()
              .default('utmi_part-example')
              .meta({ description: 'utmi_part (internal utm).' })
              .exactOptional(),
          })
          .meta({
            description:
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          })
          .exactOptional(),
        messages: z
          .array(z.any())
          .meta({
            description:
              'Array containing an object for each message generated by our servers while processing the request.',
          })
          .exactOptional(),
        openTextField: z
          .string()
          .nullable()
          .default('open-text-example')
          .meta({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
          })
          .exactOptional(),
        orderFormId: z
          .string()
          .meta({ description: 'ID of the orderForm corresponding to a specific cart.' })
          .exactOptional(),
        paymentData: z
          .object({
            giftCards: z
              .array(
                z.object({
                  balance: z
                    .int()
                    .meta({ description: 'Gift card balance in cents.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Gift card ID.' }).exactOptional(),
                  inUse: z
                    .boolean()
                    .meta({ description: 'Indicates whether gift card is in use.' })
                    .exactOptional(),
                  isSpecialCard: z
                    .boolean()
                    .meta({ description: 'Indicates whether gift card is special.' })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Gift card name.' }).exactOptional(),
                  redemptionCode: z
                    .string()
                    .meta({ description: 'Gift card redemption code.' })
                    .exactOptional(),
                  value: z.int().meta({ description: 'Gift card value in cents.' }).exactOptional(),
                }),
              )
              .meta({ description: 'Gift card information, if it applies to the order.' })
              .exactOptional(),
            transactions: z
              .array(
                z.object({
                  isActive: z
                    .boolean()
                    .meta({ description: 'Indicates whether transaction is active.' })
                    .exactOptional(),
                  merchantName: z.string().meta({ description: 'Merchant name.' }).exactOptional(),
                  payments: z
                    .array(
                      z.object({
                        accountId: z.string().meta({ description: 'Account ID.' }).exactOptional(),
                        bin: z.string().meta({ description: 'Bin.' }).exactOptional(),
                        installments: z
                          .int()
                          .meta({ description: 'Number of installments.' })
                          .exactOptional(),
                        paymentSystem: z
                          .string()
                          .meta({ description: 'Payment system.' })
                          .exactOptional(),
                        referenceValue: z
                          .int()
                          .meta({
                            description:
                              'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                          })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({
                            description:
                              'Value including interest, in case it applies. Displayed in cents.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Information on each payment.' })
                    .exactOptional(),
                  sharedTransaction: z
                    .boolean()
                    .meta({ description: 'Indicates whather transaction is shared.' })
                    .exactOptional(),
                  transactionId: z
                    .string()
                    .meta({ description: 'Transaction ID.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information on each transaction pertinent to the order.' })
              .exactOptional(),
          })
          .meta({ description: "Information on the order's payment." })
          .exactOptional(),
        profileProvider: z.string().meta({ description: 'Profile provider.' }).exactOptional(),
        ratesAndBenefitsData: z
          .object({
            rateAndBenefitsIdentifiers: z
              .array(z.string())
              .meta({ description: 'List with rates and benefits identifiers.' })
              .exactOptional(),
            teaser: z
              .array(z.string())
              .meta({ description: 'List with rates and benefits teasers.' })
              .exactOptional(),
          })
          .meta({ description: 'Information on rates and benefits that apply to the order.' })
          .exactOptional(),
        salesChannel: z
          .string()
          .meta({
            description: 'Attribute created by the seller, in their VTEX store configuration.',
          })
          .exactOptional(),
        selectableGifts: z
          .array(z.any())
          .meta({ description: 'Array containing the data of the item selected as a gift.' })
          .exactOptional(),
        sellers: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Seller ID.' }).exactOptional(),
              logo: z.string().nullable().meta({ description: 'Seller logo.' }).exactOptional(),
              name: z.string().meta({ description: 'Seller name.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each seller.' })
          .exactOptional(),
        shippingData: z
          .object({
            address: z
              .object({
                addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                addressType: z
                  .string()
                  .meta({ description: 'Type of address. For example, `Residential` or `Pickup`.' })
                  .exactOptional(),
                city: z
                  .string()
                  .meta({ description: 'City of the shipping address.' })
                  .exactOptional(),
                complement: z
                  .string()
                  .nullable()
                  .meta({ description: 'Complement to the shipping address, in case it applies.' })
                  .exactOptional(),
                country: z
                  .string()
                  .meta({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  })
                  .exactOptional(),
                geoCoordinates: z
                  .array(z.number())
                  .meta({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  })
                  .exactOptional(),
                isDisposable: z
                  .boolean()
                  .meta({ description: 'Indicates whether address is disposable.' })
                  .exactOptional(),
                neighborhood: z
                  .string()
                  .meta({ description: 'Neighborhood of the shipping address.' })
                  .exactOptional(),
                number: z
                  .string()
                  .meta({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  })
                  .exactOptional(),
                postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                receiverName: z
                  .string()
                  .meta({ description: 'Name of the person who is going to receive the order.' })
                  .exactOptional(),
                reference: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .meta({ description: 'State of the shipping address.' })
                  .exactOptional(),
                street: z
                  .string()
                  .meta({ description: 'Street of the shipping address.' })
                  .exactOptional(),
              })
              .meta({ description: 'Address information.' })
              .exactOptional(),
            availableAddresses: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  addressType: z
                    .string()
                    .meta({
                      description: 'Type of address. For example, `Residential` or `Pickup`.',
                    })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ description: 'City of the shipping address.' })
                    .exactOptional(),
                  complement: z
                    .string()
                    .meta({
                      description: 'Complement to the shipping address, in case it applies.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    })
                    .exactOptional(),
                  geoCoordinates: z
                    .array(z.number())
                    .meta({
                      description:
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                    })
                    .exactOptional(),
                  isDisposable: z
                    .boolean()
                    .meta({ description: 'Indicates whether address is disposable.' })
                    .exactOptional(),
                  neighborhood: z
                    .string()
                    .meta({ description: 'Neighborhood of the shipping address.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                    })
                    .exactOptional(),
                  postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                  receiverName: z
                    .string()
                    .meta({ description: 'Name of the person who is going to receive the order.' })
                    .exactOptional(),
                  reference: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: 'State of the shipping address.' })
                    .exactOptional(),
                  street: z
                    .string()
                    .meta({ description: 'Street of the shipping address.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array with information on the available addresses for the order.',
              })
              .exactOptional(),
            logisticsInfo: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  deliveryChannels: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Delivery channel ID.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of available delivery channels.' })
                    .exactOptional(),
                  itemId: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                  itemIndex: z
                    .int()
                    .meta({
                      description:
                        'Index corresponding to the position of the object in the `items` array.',
                    })
                    .exactOptional(),
                  selectedDeliveryChannel: z
                    .string()
                    .meta({ description: 'Delivery channel selected by the customer.' })
                    .exactOptional(),
                  selectedSla: z
                    .string()
                    .meta({ description: 'SLA selected by the customer.' })
                    .exactOptional(),
                  shipsTo: z
                    .array(z.string().meta({ description: 'Three letter country code.' }))
                    .meta({ description: 'List of countries that the item may be shipped to.' })
                    .exactOptional(),
                  slas: z
                    .array(
                      z.object({
                        deliveryChannel: z
                          .string()
                          .meta({ description: 'Delivery channel.' })
                          .exactOptional(),
                        deliveryIds: z
                          .array(
                            z.object({
                              courierId: z
                                .string()
                                .meta({ description: 'Courier ID.' })
                                .exactOptional(),
                              courierName: z
                                .string()
                                .meta({ description: 'Courier name.' })
                                .exactOptional(),
                              dockId: z
                                .string()
                                .meta({ description: 'Warehouse ID.' })
                                .exactOptional(),
                              quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                              warehouseId: z
                                .string()
                                .meta({ description: 'Warehouse ID.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Information on each delivery ID.' })
                          .exactOptional(),
                        id: z.string().meta({ description: 'SLA ID.' }).exactOptional(),
                        listPrice: z
                          .int()
                          .meta({ description: 'List price in cents.' })
                          .exactOptional(),
                        lockTTL: z
                          .string()
                          .meta({ description: 'Estimate date of delivery.' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'SLA name.' }).exactOptional(),
                        pickupDistance: z
                          .int()
                          .meta({ description: 'Pickup point distance.' })
                          .exactOptional(),
                        pickupPointId: z
                          .string()
                          .nullable()
                          .meta({ description: 'Pickup point ID.' })
                          .exactOptional(),
                        pickupStoreInfo: z
                          .object({
                            additionalInfo: z
                              .string()
                              .nullable()
                              .meta({ description: 'Additional information.' })
                              .exactOptional(),
                            address: z
                              .object({
                                addressType: z
                                  .string()
                                  .meta({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  })
                                  .exactOptional(),
                                city: z
                                  .string()
                                  .meta({ description: 'City of the shipping address.' })
                                  .exactOptional(),
                                complement: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  })
                                  .exactOptional(),
                                country: z
                                  .string()
                                  .meta({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  })
                                  .exactOptional(),
                                geoCoordinates: z
                                  .array(z.number())
                                  .meta({
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  })
                                  .exactOptional(),
                                neighborhood: z
                                  .string()
                                  .meta({ description: 'Neighborhood of the shipping address.' })
                                  .exactOptional(),
                                number: z
                                  .string()
                                  .meta({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  })
                                  .exactOptional(),
                                postalCode: z
                                  .string()
                                  .meta({ description: 'Postal code.' })
                                  .exactOptional(),
                                reference: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  })
                                  .exactOptional(),
                                state: z
                                  .string()
                                  .meta({ description: 'State of the shipping address.' })
                                  .exactOptional(),
                                street: z
                                  .string()
                                  .meta({ description: 'Street of the shipping address.' })
                                  .exactOptional(),
                              })
                              .nullable()
                              .meta({ description: 'Address information.' })
                              .exactOptional(),
                            dockId: z
                              .string()
                              .nullable()
                              .meta({ description: 'Corresponding dock ID.' })
                              .exactOptional(),
                            friendlyName: z
                              .string()
                              .nullable()
                              .meta({ description: 'Friendly name.' })
                              .exactOptional(),
                            isPickupStore: z
                              .boolean()
                              .meta({ description: 'Indicates whether it is the pickup store.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Information on the pickup store.' })
                          .exactOptional(),
                        polygonName: z
                          .string()
                          .nullable()
                          .meta({ description: 'Polygon name.' })
                          .exactOptional(),
                        price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                        shippingEstimate: z
                          .string()
                          .meta({
                            description:
                              'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                          })
                          .exactOptional(),
                        shippingEstimateDate: z
                          .string()
                          .nullable()
                          .meta({ description: 'Shipping estimate date.' })
                          .exactOptional(),
                        tax: z.int().meta({ description: 'Tax in cents.' }).exactOptional(),
                        transitTime: z
                          .string()
                          .meta({
                            description:
                              'Transit time. For instance, "three business days" is represented `3bd`.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Information on available SLAs.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
              })
              .exactOptional(),
            selectedAddresses: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  addressType: z
                    .string()
                    .meta({
                      description: 'Type of address. For example, `Residential` or `Pickup`.',
                    })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ description: 'City of the shipping address.' })
                    .exactOptional(),
                  complement: z
                    .string()
                    .meta({
                      description: 'Complement to the shipping address, in case it applies.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    })
                    .exactOptional(),
                  geoCoordinates: z
                    .array(z.number())
                    .meta({
                      description:
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                    })
                    .exactOptional(),
                  isDisposable: z
                    .boolean()
                    .meta({ description: 'Indicates whether address is disposable.' })
                    .exactOptional(),
                  neighborhood: z
                    .string()
                    .meta({ description: 'Neighborhood of the shipping address.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                    })
                    .exactOptional(),
                  postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                  receiverName: z
                    .string()
                    .meta({ description: 'Name of the person who is going to receive the order.' })
                    .exactOptional(),
                  reference: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: 'State of the shipping address.' })
                    .exactOptional(),
                  street: z
                    .string()
                    .meta({ description: 'Street of the shipping address.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array with information on the selected addresses for the order.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Shipping information pertinent to the order.' })
          .exactOptional(),
        storeId: z.string().nullable().meta({ description: 'ID of the store.' }).exactOptional(),
        storePreferencesData: z
          .object({})
          .meta({
            description:
              "Object containing data from the store's configuration (stored in VTEX's License Manager).",
          })
          .exactOptional(),
        subscriptionData: z
          .object({})
          .nullable()
          .meta({ description: 'Subscription information.' })
          .exactOptional(),
        totalizers: z
          .array(z.any())
          .meta({
            description:
              'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
          })
          .exactOptional(),
        userProfileId: z
          .string()
          .meta({ description: 'Unique ID associated with the customer profile.' })
          .exactOptional(),
        userType: z.string().nullable().meta({ description: 'User type.' }).exactOptional(),
        value: z
          .int()
          .meta({
            description:
              'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
          })
          .exactOptional(),
      }),
    ),
  postApiCheckoutPubOrderFormOrderFormIdItemsRemoveAll: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/items/removeAll',
      tags: ['Shopping cart'],
      summary: 'Remove all items',
      description:
        'This request removes all items from a given cart, leaving it empty.\r\n\r\nYou must send an empty JSON in the body of the request.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\n**Important**: **Request Body** must always be sent with empty value "{ }" in this endpoint.',
    })
    .input(z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }))
    .output(z.object({})),
  postApiCheckoutPubOrderFormOrderFormIdItemsUpdate: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/items/update',
      tags: ['Shopping cart'],
      summary: 'Update cart items',
      description:
        'You can use this request to:\n\r\n\r1. Change the quantity of one or more items in a specific cart.\n\r2. Remove an item from the cart (by sending the `quantity` value = `0` in the request body).\r\n\r\n**Important**: To remove all items from the cart at the same time, use the [Remove all items](https://developers.vtex.com/vtex-rest-api/reference/removeallitems) endpoint.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure that represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\r> This request has a time out of 45 seconds.',
    })
    .input(
      z.object({
        orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a'),
        allowedOutdatedData: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .default(['paymentData'])
          .exactOptional(),
        orderItems: z
          .array(
            z.object({
              index: z
                .int()
                .meta({ description: 'The position of the item in the array.', examples: [0] }),
              quantity: z
                .int32()
                .meta({ description: 'The quantity of the item in the cart.', examples: [3] }),
            }),
          )
          .meta({
            description:
              'Array containing the cart items. Each object inside this array corresponds to a different item.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        allowManualPrice: z
          .boolean()
          .meta({ description: 'Permission to modify item price manually.' })
          .exactOptional(),
        availableAccounts: z
          .array(z.string())
          .meta({ description: 'Available accounts.' })
          .exactOptional(),
        availableAddresses: z
          .array(
            z.object({
              addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
              addressType: z.string().meta({ description: 'Address type.' }).exactOptional(),
              city: z.string().meta({ description: 'City of the address.' }).exactOptional(),
              complement: z
                .string()
                .nullable()
                .meta({ description: 'Complement to the address.' })
                .exactOptional(),
              country: z
                .string()
                .meta({ description: 'Country of the address. ISO three-letter code.' })
                .exactOptional(),
              geoCoordinates: z
                .array(z.string())
                .meta({ description: 'List with the two geocoordinates.' })
                .exactOptional(),
              isDisposable: z
                .boolean()
                .meta({ description: 'Indicates whether address is disposable.' })
                .exactOptional(),
              neighborhood: z
                .string()
                .meta({ description: 'Neighborhood of the address.' })
                .exactOptional(),
              number: z.string().meta({ description: 'Number of the address.' }).exactOptional(),
              receiverName: z
                .string()
                .meta({ description: 'Name of the receiver.' })
                .exactOptional(),
              reference: z
                .string()
                .nullable()
                .meta({ description: 'Reference that may help in the location of the address.' })
                .exactOptional(),
              state: z.string().meta({ description: 'State of the address.' }).exactOptional(),
              street: z.string().meta({ description: 'Street of the address.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each available address.' })
          .exactOptional(),
        canEditData: z.boolean().meta({ description: 'Data can be edited.' }).exactOptional(),
        clientPreferencesData: z
          .object({
            locale: z
              .string()
              .meta({ description: "Client's locale. Examples: `pt-BR` and `en-US`." })
              .exactOptional(),
            optinNewsLetter: z
              .boolean()
              .default(false)
              .meta({
                description: '`true` if the client opted to receive newsletter from the store.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'Object containing preferences from the client who placed the order.',
          })
          .exactOptional(),
        clientProfileData: z
          .object({
            corporateDocument: z
              .string()
              .nullable()
              .meta({ description: 'Corporate document, if the customer is a legal entity.' })
              .exactOptional(),
            corporateName: z
              .string()
              .nullable()
              .meta({ description: 'Company name, if the customer is a legal entity.' })
              .exactOptional(),
            corporatePhone: z
              .string()
              .nullable()
              .meta({ description: 'Corporate phone number, if the customer is a legal entity.' })
              .exactOptional(),
            customerClass: z
              .string()
              .nullable()
              .meta({ description: 'Customer class.' })
              .exactOptional(),
            document: z
              .string()
              .meta({ description: 'Document informed by the customer.' })
              .exactOptional(),
            documentType: z
              .string()
              .meta({ description: 'Type of the document informed by the customer.' })
              .exactOptional(),
            email: z.string().meta({ description: 'Email address.' }).exactOptional(),
            firstName: z.string().meta({ description: 'First name.' }).exactOptional(),
            isCorporate: z
              .boolean()
              .meta({ description: 'Indicates whether the customer is a legal entity.' })
              .exactOptional(),
            lastName: z.string().meta({ description: 'Last name.' }).exactOptional(),
            phone: z.string().meta({ description: 'Phone number.' }).exactOptional(),
            profileCompleteOnLoading: z
              .boolean()
              .meta({ description: 'Indicates whether profile is complete on loading.' })
              .exactOptional(),
            profileErrorOnLoading: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates whether profile presents error on loading.' })
              .exactOptional(),
            stateInscription: z
              .string()
              .nullable()
              .meta({ description: 'State inscription, if the customer is a legal entity.' })
              .exactOptional(),
            tradeName: z
              .string()
              .nullable()
              .meta({ description: 'Trade name, if the customer is a legal entity.' })
              .exactOptional(),
          })
          .meta({ description: "Customer's profile information." })
          .exactOptional(),
        commercialConditionData: z
          .object({})
          .nullable()
          .meta({ description: 'Object containing commercial condition information.' })
          .exactOptional(),
        customData: z
          .object({})
          .nullable()
          .meta({ description: 'Customer additional information.' })
          .exactOptional(),
        giftRegistryData: z
          .object({})
          .nullable()
          .meta({ description: 'Gift registry list information.' })
          .exactOptional(),
        hooksData: z
          .object({})
          .nullable()
          .meta({ description: 'Hooks information.' })
          .exactOptional(),
        ignoreProfileData: z
          .boolean()
          .meta({ description: 'Ignore customer profile data.' })
          .exactOptional(),
        invoiceData: z
          .object({})
          .nullable()
          .meta({ description: "Object containing information pertinent to the order's invoice." })
          .exactOptional(),
        isCheckedIn: z
          .boolean()
          .meta({ description: 'Indicates whether order is checked in.' })
          .exactOptional(),
        itemMetadata: z
          .object({
            items: z
              .array(
                z.object({
                  detailUrl: z.string().meta({ description: 'Detail URL.' }).exactOptional(),
                  ean: z
                    .string()
                    .nullable()
                    .meta({ description: 'European Article Number.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                  imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
                  name: z.string().meta({ description: 'Product name.' }).exactOptional(),
                  productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                  refId: z.string().meta({ description: 'Ref ID.' }).exactOptional(),
                  seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                  skuName: z.string().meta({ description: 'SKU name.' }).exactOptional(),
                }),
              )
              .meta({
                description: 'List of objects containing metadata on each item in the order.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Item metadata.' })
          .exactOptional(),
        items: z
          .array(
            z.object({
              additionalInfo: z
                .object({
                  brandId: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                  brandName: z.string().meta({ description: 'Brand name.' }).exactOptional(),
                  dimension: z
                    .string()
                    .nullable()
                    .meta({ description: 'Dimension.' })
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
              availability: z.string().meta({ description: 'Availability.' }).exactOptional(),
              bundleItems: z
                .array(
                  z.object({
                    id: z.int().meta({ description: 'Service identifier.' }).exactOptional(),
                    name: z.string().meta({ description: 'Service name.' }).exactOptional(),
                    price: z.int().meta({ description: 'Service price in cents.' }).exactOptional(),
                    type: z.string().meta({ description: 'Service type.' }).exactOptional(),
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
              id: z.string().meta({ description: 'ID of the item.' }).exactOptional(),
              imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
              isGift: z
                .boolean()
                .meta({ description: 'Indicates whether item is a gift.' })
                .exactOptional(),
              listPrice: z.int().meta({ description: 'List price in cents.' }).exactOptional(),
              manualPrice: z
                .int()
                .nullable()
                .meta({ description: 'Manual price in cents.' })
                .exactOptional(),
              manualPriceAppliedBy: z
                .string()
                .nullable()
                .meta({ description: 'User that applied the manual price, if that is the case.' })
                .exactOptional(),
              manufacturerCode: z
                .string()
                .nullable()
                .meta({ description: 'Manufacturer code.' })
                .exactOptional(),
              measurementUnit: z
                .string()
                .meta({ description: 'Measurement unit.' })
                .exactOptional(),
              modalType: z.string().nullable().meta({ description: 'Modal type.' }).exactOptional(),
              name: z.string().meta({ description: 'Product name.' }).exactOptional(),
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
              price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
              priceDefinition: z
                .object({
                  calculatedSellingPrice: z
                    .int()
                    .meta({ description: "Item's calculated unitary selling price in cents." })
                    .exactOptional(),
                  sellingPrices: z
                    .array(
                      z.object({
                        quantity: z
                          .int()
                          .meta({
                            description:
                              'Rounding quantity, meaning how many items are rounded to this value.',
                          })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({ description: 'Value in cents for that specific rounding.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                    })
                    .exactOptional(),
                  total: z
                    .int()
                    .meta({ description: 'Total value for all units of the item in cents.' })
                    .exactOptional(),
                })
                .meta({ description: 'Price information for all units of a specific item.' })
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
                    name: z.string().meta({ description: 'Price tag name.' }).exactOptional(),
                    rawValue: z.int().meta({ description: 'Price tag raw value.' }).exactOptional(),
                    value: z.int().meta({ description: 'Price tag value.' }).exactOptional(),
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
                  description: 'Object, where each field is an ID from `productCategoryIds`.',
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
              rewardValue: z.int().meta({ description: 'Reward value in cents.' }).exactOptional(),
              seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
              sellerChain: z
                .array(z.string().meta({ description: 'Seller.' }))
                .meta({
                  description:
                    'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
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
              uniqueId: z.string().meta({ description: 'Unique ID.' }).exactOptional(),
              unitMultiplier: z.int().meta({ description: 'Unit multiplier.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each item in the order.' })
          .exactOptional(),
        itemsOrdination: z
          .object({
            ascending: z
              .boolean()
              .meta({ description: 'Indicates whether the ordering is ascending.' })
              .exactOptional(),
            criteria: z
              .string()
              .meta({ description: 'Criteria adopted to order the items in the list.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Object containing information about the ordering of items within the `orderForm`.',
          })
          .exactOptional(),
        loggedIn: z
          .boolean()
          .meta({ description: 'Indicates whether the user is logged into the store.' })
          .exactOptional(),
        marketingData: z
          .object({
            coupon: z
              .string()
              .default('free-shipping')
              .meta({
                description:
                  'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
              })
              .exactOptional(),
            utmCampaign: z
              .string()
              .default('Black friday')
              .meta({ description: 'UTM campaign' })
              .exactOptional(),
            utmMedium: z
              .string()
              .default('CPC')
              .meta({ description: 'UTM medium.' })
              .exactOptional(),
            utmSource: z
              .string()
              .default('Facebook')
              .meta({ description: 'UTM source.' })
              .exactOptional(),
            utmiCampaign: z
              .string()
              .nullable()
              .default('utmi_campaign-example')
              .meta({ description: 'utmi_campaign (internal utm).' })
              .exactOptional(),
            utmiPage: z
              .string()
              .nullable()
              .default('utmi_page-example')
              .meta({ description: 'utmi_page (internal utm).' })
              .exactOptional(),
            utmiPart: z
              .string()
              .nullable()
              .default('utmi_part-example')
              .meta({ description: 'utmi_part (internal utm).' })
              .exactOptional(),
          })
          .meta({
            description:
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          })
          .exactOptional(),
        messages: z
          .array(z.any())
          .meta({
            description:
              'Array containing an object for each message generated by our servers while processing the request.',
          })
          .exactOptional(),
        openTextField: z
          .string()
          .nullable()
          .default('open-text-example')
          .meta({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
          })
          .exactOptional(),
        orderFormId: z
          .string()
          .meta({ description: 'ID of the orderForm corresponding to a specific cart.' })
          .exactOptional(),
        paymentData: z
          .object({
            giftCards: z
              .array(
                z.object({
                  balance: z
                    .int()
                    .meta({ description: 'Gift card balance in cents.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Gift card ID.' }).exactOptional(),
                  inUse: z
                    .boolean()
                    .meta({ description: 'Indicates whether gift card is in use.' })
                    .exactOptional(),
                  isSpecialCard: z
                    .boolean()
                    .meta({ description: 'Indicates whether gift card is special.' })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Gift card name.' }).exactOptional(),
                  redemptionCode: z
                    .string()
                    .meta({ description: 'Gift card redemption code.' })
                    .exactOptional(),
                  value: z.int().meta({ description: 'Gift card value in cents.' }).exactOptional(),
                }),
              )
              .meta({ description: 'Gift card information, if it applies to the order.' })
              .exactOptional(),
            transactions: z
              .array(
                z.object({
                  isActive: z
                    .boolean()
                    .meta({ description: 'Indicates whether transaction is active.' })
                    .exactOptional(),
                  merchantName: z.string().meta({ description: 'Merchant name.' }).exactOptional(),
                  payments: z
                    .array(
                      z.object({
                        accountId: z.string().meta({ description: 'Account ID.' }).exactOptional(),
                        bin: z.string().meta({ description: 'Bin.' }).exactOptional(),
                        installments: z
                          .int()
                          .meta({ description: 'Number of installments.' })
                          .exactOptional(),
                        paymentSystem: z
                          .string()
                          .meta({ description: 'Payment system.' })
                          .exactOptional(),
                        referenceValue: z
                          .int()
                          .meta({
                            description:
                              'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                          })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({
                            description:
                              'Value including interest, in case it applies. Displayed in cents.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Information on each payment.' })
                    .exactOptional(),
                  sharedTransaction: z
                    .boolean()
                    .meta({ description: 'Indicates whather transaction is shared.' })
                    .exactOptional(),
                  transactionId: z
                    .string()
                    .meta({ description: 'Transaction ID.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information on each transaction pertinent to the order.' })
              .exactOptional(),
          })
          .meta({ description: "Information on the order's payment." })
          .exactOptional(),
        profileProvider: z.string().meta({ description: 'Profile provider.' }).exactOptional(),
        ratesAndBenefitsData: z
          .object({
            rateAndBenefitsIdentifiers: z
              .array(z.string())
              .meta({ description: 'List with rates and benefits identifiers.' })
              .exactOptional(),
            teaser: z
              .array(z.string())
              .meta({ description: 'List with rates and benefits teasers.' })
              .exactOptional(),
          })
          .meta({ description: 'Information on rates and benefits that apply to the order.' })
          .exactOptional(),
        salesChannel: z
          .string()
          .meta({
            description: 'Attribute created by the seller, in their VTEX store configuration.',
          })
          .exactOptional(),
        selectableGifts: z
          .array(z.any())
          .meta({ description: 'Array containing the data of the item selected as a gift.' })
          .exactOptional(),
        sellers: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Seller ID.' }).exactOptional(),
              logo: z.string().nullable().meta({ description: 'Seller logo.' }).exactOptional(),
              name: z.string().meta({ description: 'Seller name.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each seller.' })
          .exactOptional(),
        shippingData: z
          .object({
            address: z
              .object({
                addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                addressType: z
                  .string()
                  .meta({ description: 'Type of address. For example, `Residential` or `Pickup`.' })
                  .exactOptional(),
                city: z
                  .string()
                  .meta({ description: 'City of the shipping address.' })
                  .exactOptional(),
                complement: z
                  .string()
                  .nullable()
                  .meta({ description: 'Complement to the shipping address, in case it applies.' })
                  .exactOptional(),
                country: z
                  .string()
                  .meta({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  })
                  .exactOptional(),
                geoCoordinates: z
                  .array(z.string())
                  .meta({
                    description:
                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                  })
                  .exactOptional(),
                isDisposable: z
                  .boolean()
                  .meta({ description: 'Indicates whether address is disposable.' })
                  .exactOptional(),
                neighborhood: z
                  .string()
                  .meta({ description: 'Neighborhood of the shipping address.' })
                  .exactOptional(),
                number: z
                  .string()
                  .meta({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  })
                  .exactOptional(),
                postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                receiverName: z
                  .string()
                  .meta({ description: 'Name of the person who is going to receive the order.' })
                  .exactOptional(),
                reference: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .meta({ description: 'State of the shipping address.' })
                  .exactOptional(),
                street: z
                  .string()
                  .meta({ description: 'Street of the shipping address.' })
                  .exactOptional(),
              })
              .meta({ description: 'Address information.' })
              .exactOptional(),
            availableAddresses: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  addressType: z
                    .string()
                    .meta({
                      description: 'Type of address. For example, `Residential` or `Pickup`.',
                    })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ description: 'City of the shipping address.' })
                    .exactOptional(),
                  complement: z
                    .string()
                    .meta({
                      description: 'Complement to the shipping address, in case it applies.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    })
                    .exactOptional(),
                  geoCoordinates: z
                    .array(z.string())
                    .meta({
                      description:
                        'Array with two strings with geocoordinates, first latitude, then longitude.',
                    })
                    .exactOptional(),
                  isDisposable: z
                    .boolean()
                    .meta({ description: 'Indicates whether address is disposable.' })
                    .exactOptional(),
                  neighborhood: z
                    .string()
                    .meta({ description: 'Neighborhood of the shipping address.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                    })
                    .exactOptional(),
                  postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                  receiverName: z
                    .string()
                    .meta({ description: 'Name of the person who is going to receive the order.' })
                    .exactOptional(),
                  reference: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: 'State of the shipping address.' })
                    .exactOptional(),
                  street: z
                    .string()
                    .meta({ description: 'Street of the shipping address.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array with information on the available addresses for the order.',
              })
              .exactOptional(),
            logisticsInfo: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  deliveryChannels: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Delivery channel ID.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of available delivery channels.' })
                    .exactOptional(),
                  itemId: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                  itemIndex: z
                    .int()
                    .meta({
                      description:
                        'Index corresponding to the position of the object in the `items` array.',
                    })
                    .exactOptional(),
                  selectedDeliveryChannel: z
                    .string()
                    .meta({ description: 'Delivery channel selected by the customer.' })
                    .exactOptional(),
                  selectedSla: z
                    .string()
                    .meta({ description: 'SLA selected by the customer.' })
                    .exactOptional(),
                  shipsTo: z
                    .array(z.string().meta({ description: 'Three letter country code.' }))
                    .meta({ description: 'List of countries that the item may be shipped to.' })
                    .exactOptional(),
                  slas: z
                    .array(
                      z.object({
                        deliveryChannel: z
                          .string()
                          .meta({ description: 'Delivery channel.' })
                          .exactOptional(),
                        deliveryIds: z
                          .array(
                            z.object({
                              courierId: z
                                .string()
                                .meta({ description: 'Courier ID.' })
                                .exactOptional(),
                              courierName: z
                                .string()
                                .meta({ description: 'Courier name.' })
                                .exactOptional(),
                              dockId: z
                                .string()
                                .meta({ description: 'Warehouse ID.' })
                                .exactOptional(),
                              quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                              warehouseId: z
                                .string()
                                .meta({ description: 'Warehouse ID.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Information on each delivery ID.' })
                          .exactOptional(),
                        id: z.string().meta({ description: 'SLA ID.' }).exactOptional(),
                        listPrice: z
                          .int()
                          .meta({ description: 'List price in cents.' })
                          .exactOptional(),
                        lockTTL: z
                          .string()
                          .meta({ description: 'Estimate date of delivery.' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'SLA name.' }).exactOptional(),
                        pickupDistance: z
                          .int()
                          .meta({ description: 'Pickup point distance.' })
                          .exactOptional(),
                        pickupPointId: z
                          .string()
                          .nullable()
                          .meta({ description: 'Pickup point ID.' })
                          .exactOptional(),
                        pickupStoreInfo: z
                          .object({
                            additionalInfo: z
                              .string()
                              .nullable()
                              .meta({ description: 'Additional information.' })
                              .exactOptional(),
                            address: z
                              .object({
                                addressType: z
                                  .string()
                                  .meta({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  })
                                  .exactOptional(),
                                city: z
                                  .string()
                                  .meta({ description: 'City of the shipping address.' })
                                  .exactOptional(),
                                complement: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  })
                                  .exactOptional(),
                                country: z
                                  .string()
                                  .meta({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  })
                                  .exactOptional(),
                                geoCoordinates: z
                                  .array(z.string())
                                  .meta({
                                    description:
                                      'Array with two strings with geocoordinates, first latitude, then longitude.',
                                  })
                                  .exactOptional(),
                                neighborhood: z
                                  .string()
                                  .meta({ description: 'Neighborhood of the shipping address.' })
                                  .exactOptional(),
                                number: z
                                  .string()
                                  .meta({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  })
                                  .exactOptional(),
                                postalCode: z
                                  .string()
                                  .meta({ description: 'Postal code.' })
                                  .exactOptional(),
                                reference: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  })
                                  .exactOptional(),
                                state: z
                                  .string()
                                  .meta({ description: 'State of the shipping address.' })
                                  .exactOptional(),
                                street: z
                                  .string()
                                  .meta({ description: 'Street of the shipping address.' })
                                  .exactOptional(),
                              })
                              .nullable()
                              .meta({ description: 'Address information.' })
                              .exactOptional(),
                            dockId: z
                              .string()
                              .nullable()
                              .meta({ description: 'Corresponding dock ID.' })
                              .exactOptional(),
                            friendlyName: z
                              .string()
                              .nullable()
                              .meta({ description: 'Friendly name.' })
                              .exactOptional(),
                            isPickupStore: z
                              .boolean()
                              .meta({ description: 'Indicates whether it is the pickup store.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Information on the pickup store.' })
                          .exactOptional(),
                        polygonName: z
                          .string()
                          .nullable()
                          .meta({ description: 'Polygon name.' })
                          .exactOptional(),
                        price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                        shippingEstimate: z
                          .string()
                          .meta({
                            description:
                              'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                          })
                          .exactOptional(),
                        shippingEstimateDate: z
                          .string()
                          .nullable()
                          .meta({ description: 'Shipping estimate date.' })
                          .exactOptional(),
                        tax: z.int().meta({ description: 'Tax in cents.' }).exactOptional(),
                        transitTime: z
                          .string()
                          .meta({
                            description:
                              'Transit time. For instance, "three business days" is represented as `3bd`.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Information on available SLAs.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
              })
              .exactOptional(),
            selectedAddresses: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  addressType: z
                    .string()
                    .meta({
                      description: 'Type of address. For example, `Residential` or `Pickup`.',
                    })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ description: 'City of the shipping address.' })
                    .exactOptional(),
                  complement: z
                    .string()
                    .meta({
                      description: 'Complement to the shipping address, in case it applies.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    })
                    .exactOptional(),
                  geoCoordinates: z
                    .array(z.string())
                    .meta({
                      description:
                        'Array with two strings with geocoordinates, first latitude, then longitude.',
                    })
                    .exactOptional(),
                  isDisposable: z
                    .boolean()
                    .meta({ description: 'Indicates whether address is disposable.' })
                    .exactOptional(),
                  neighborhood: z
                    .string()
                    .meta({ description: 'Neighborhood of the shipping address.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                    })
                    .exactOptional(),
                  postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                  receiverName: z
                    .string()
                    .meta({ description: 'Name of the person who is going to receive the order.' })
                    .exactOptional(),
                  reference: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: 'State of the shipping address.' })
                    .exactOptional(),
                  street: z
                    .string()
                    .meta({ description: 'Street of the shipping address.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array with information on the selected addresses for the order.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Shipping information pertinent to the order.' })
          .exactOptional(),
        storeId: z.string().nullable().meta({ description: 'ID of the store.' }).exactOptional(),
        storePreferencesData: z
          .object({})
          .meta({
            description:
              "Object containing data from the store's configuration (stored in VTEX's License Manager).",
          })
          .exactOptional(),
        subscriptionData: z
          .object({})
          .nullable()
          .meta({ description: 'Subscription information.' })
          .exactOptional(),
        totalizers: z
          .array(z.any())
          .meta({
            description:
              'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
          })
          .exactOptional(),
        userProfileId: z
          .string()
          .meta({ description: 'Unique ID associated with the customer profile.' })
          .exactOptional(),
        userType: z.string().nullable().meta({ description: 'User type.' }).exactOptional(),
        value: z
          .int()
          .meta({
            description:
              'Total value of the order without separating cents. For example, $24.99 is represented as `2499`.',
          })
          .exactOptional(),
      }),
    ),
  putApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPrice: oc
    .route({
      method: 'PUT',
      path: '/api/checkout/pub/orderForm/{orderFormId}/items/{itemIndex}/price',
      tags: ['Shopping cart'],
      summary: 'Change price',
      description:
        "This request changes the price of an SKU in a cart. You can also perform type of bulk price change with the [Update cart items request](https://developers.vtex.com/vtex-rest-api/reference/shopping-cart#itemsupdate)\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\n\r\n\rYou need to inform which cart you are referring to, by sending its `orderFormId`; and what is the item whose price you want to change, by sending its `itemIndex`.\n\r\n\rYou also need to pass the new price value in the body.\n\r\n\rRemember that, to use this endpoint, the feature of *manual price* must be active. To check if it's active, use the [Get orderForm configuration](https://developers.vtex.com/reference#getorderformconfiguration) endpoint. To make it active, use the [Update orderForm configuration](https://developers.vtex.com/reference#updateorderformconfiguration) endpoint, making the `allowManualPrice` field `true`.\n\r\n\r> Whenever you use this request to change the price of an item, all items in that cart with the same SKU are affected by this change. This applies even to items that share the SKU but have been separated into different objects in the `items` array due to customizations or attachments, for example.",
    })
    .input(
      z.object({
        orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a'),
        itemIndex: z.string(),
        price: z.int32().meta({ description: 'The new price of the item.' }),
      }),
    ),
  postApiCheckoutPubOrderFormOrderFormIdMessagesClear: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/messages/clear',
      tags: ['Configuration'],
      summary: 'Clear orderForm messages',
      description:
        'This request removes all messages from the `messages` field of the orderForm , leaving it empty.\r\n\r\nYou must send an empty JSON in the body of the request.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\n**Important**: **Request Body** must always be sent with empty value "{ }" in this endpoint.',
    })
    .input(z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') }))
    .output(
      z.object({
        allowManualPrice: z
          .boolean()
          .meta({ description: 'Permission to modify item price manually.' })
          .exactOptional(),
        availableAccounts: z
          .array(z.string())
          .meta({ description: 'Available accounts.' })
          .exactOptional(),
        availableAddresses: z
          .array(
            z.object({
              addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
              addressType: z.string().meta({ description: 'Address type.' }).exactOptional(),
              city: z.string().meta({ description: 'City of the address.' }).exactOptional(),
              complement: z
                .string()
                .nullable()
                .meta({ description: 'Complement to the address.' })
                .exactOptional(),
              country: z
                .string()
                .meta({ description: 'Country of the address. ISO three-letter code.' })
                .exactOptional(),
              geoCoordinates: z
                .array(z.number())
                .meta({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                })
                .exactOptional(),
              isDisposable: z
                .boolean()
                .meta({ description: 'Indicates whether address is disposable.' })
                .exactOptional(),
              neighborhood: z
                .string()
                .meta({ description: 'Neighborhood of the address.' })
                .exactOptional(),
              number: z.string().meta({ description: 'Number of the address.' }).exactOptional(),
              receiverName: z
                .string()
                .meta({ description: 'Name of the receiver.' })
                .exactOptional(),
              reference: z
                .string()
                .nullable()
                .meta({ description: 'Reference that may help in the location of the address.' })
                .exactOptional(),
              state: z.string().meta({ description: 'State of the address.' }).exactOptional(),
              street: z.string().meta({ description: 'Street of the address.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each available address.' })
          .exactOptional(),
        canEditData: z.boolean().meta({ description: 'Data can be edited.' }).exactOptional(),
        clientPreferencesData: z
          .object({
            locale: z
              .string()
              .meta({ description: "Client's locale. Examples: `pt-BR` and `en-US`." })
              .exactOptional(),
            optinNewsLetter: z
              .boolean()
              .default(false)
              .meta({
                description: '`true` if the client opted to receive newsletter from the store.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'Object containing preferences from the client who placed the order.',
          })
          .exactOptional(),
        clientProfileData: z
          .object({
            corporateDocument: z
              .string()
              .nullable()
              .meta({ description: 'Corporate document, if the customer is a legal entity.' })
              .exactOptional(),
            corporateName: z
              .string()
              .nullable()
              .meta({ description: 'Company name, if the customer is a legal entity.' })
              .exactOptional(),
            corporatePhone: z
              .string()
              .nullable()
              .meta({ description: 'Corporate phone number, if the customer is a legal entity.' })
              .exactOptional(),
            customerClass: z
              .string()
              .nullable()
              .meta({ description: 'Customer class.' })
              .exactOptional(),
            document: z
              .string()
              .meta({ description: 'Document informed by the customer.' })
              .exactOptional(),
            documentType: z
              .string()
              .meta({ description: 'Type of the document informed by the customer.' })
              .exactOptional(),
            email: z.string().meta({ description: 'Email address.' }).exactOptional(),
            firstName: z.string().meta({ description: 'First name.' }).exactOptional(),
            isCorporate: z
              .boolean()
              .meta({ description: 'Indicates whether the customer is a legal entity.' })
              .exactOptional(),
            lastName: z.string().meta({ description: 'Last name.' }).exactOptional(),
            phone: z.string().meta({ description: 'Phone number.' }).exactOptional(),
            profileCompleteOnLoading: z
              .boolean()
              .meta({ description: 'Indicates whether profile is complete on loading.' })
              .exactOptional(),
            profileErrorOnLoading: z
              .boolean()
              .nullable()
              .meta({ description: 'Indicates whether profile presents error on loading.' })
              .exactOptional(),
            stateInscription: z
              .string()
              .nullable()
              .meta({ description: 'State inscription, if the customer is a legal entity.' })
              .exactOptional(),
            tradeName: z
              .string()
              .nullable()
              .meta({ description: 'Trade name, if the customer is a legal entity.' })
              .exactOptional(),
          })
          .meta({ description: "Customer's profile information." })
          .exactOptional(),
        commercialConditionData: z
          .object({})
          .nullable()
          .meta({ description: 'Object containing commercial condition information.' })
          .exactOptional(),
        customData: z
          .object({})
          .nullable()
          .meta({ description: 'Customer additional information.' })
          .exactOptional(),
        giftRegistryData: z
          .object({})
          .nullable()
          .meta({ description: 'Gift registry list information.' })
          .exactOptional(),
        hooksData: z
          .object({})
          .nullable()
          .meta({ description: 'Hooks information.' })
          .exactOptional(),
        ignoreProfileData: z
          .boolean()
          .meta({ description: 'Ignore customer profile data.' })
          .exactOptional(),
        invoiceData: z
          .object({})
          .nullable()
          .meta({ description: "Object containing information pertinent to the order's invoice." })
          .exactOptional(),
        isCheckedIn: z
          .boolean()
          .meta({ description: 'Indicates whether order is checked in.' })
          .exactOptional(),
        itemMetadata: z
          .object({
            items: z
              .array(
                z.object({
                  detailUrl: z.string().meta({ description: 'Detail URL.' }).exactOptional(),
                  ean: z
                    .string()
                    .nullable()
                    .meta({ description: 'European Article Number.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                  imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
                  name: z.string().meta({ description: 'Product name.' }).exactOptional(),
                  productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                  refId: z.string().meta({ description: 'Ref ID.' }).exactOptional(),
                  seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                  skuName: z.string().meta({ description: 'SKU name.' }).exactOptional(),
                }),
              )
              .meta({
                description: 'List of objects containing metadata on each item in the order.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Item metadata.' })
          .exactOptional(),
        items: z
          .array(
            z.object({
              additionalInfo: z
                .object({
                  brandId: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                  brandName: z.string().meta({ description: 'Brand name.' }).exactOptional(),
                  dimension: z
                    .string()
                    .nullable()
                    .meta({ description: 'Dimension.' })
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
              availability: z.string().meta({ description: 'Availability.' }).exactOptional(),
              bundleItems: z
                .array(
                  z.object({
                    id: z.int().meta({ description: 'Service identifier.' }).exactOptional(),
                    name: z.string().meta({ description: 'Service name.' }).exactOptional(),
                    price: z.int().meta({ description: 'Service price in cents.' }).exactOptional(),
                    type: z.string().meta({ description: 'Service type.' }).exactOptional(),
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
              id: z.string().meta({ description: 'ID of the item.' }).exactOptional(),
              imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
              isGift: z
                .boolean()
                .meta({ description: 'Indicates whether item is a gift.' })
                .exactOptional(),
              listPrice: z.int().meta({ description: 'List price in cents.' }).exactOptional(),
              manualPrice: z
                .int()
                .nullable()
                .meta({ description: 'Manual price in cents.' })
                .exactOptional(),
              manualPriceAppliedBy: z
                .string()
                .nullable()
                .meta({ description: 'User that applied the manual price, if that is the case.' })
                .exactOptional(),
              manufacturerCode: z
                .string()
                .nullable()
                .meta({ description: 'Manufacturer code.' })
                .exactOptional(),
              measurementUnit: z
                .string()
                .meta({ description: 'Measurement unit.' })
                .exactOptional(),
              modalType: z.string().nullable().meta({ description: 'Modal type.' }).exactOptional(),
              name: z.string().meta({ description: 'Product name.' }).exactOptional(),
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
              price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
              priceDefinition: z
                .object({
                  calculatedSellingPrice: z
                    .int()
                    .meta({ description: "Item's calculated unitary selling price in cents." })
                    .exactOptional(),
                  sellingPrices: z
                    .array(
                      z.object({
                        quantity: z
                          .int()
                          .meta({
                            description:
                              'Rounding quantity, meaning how many items are rounded to this value.',
                          })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({ description: 'Value in cents for that specific rounding.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                    })
                    .exactOptional(),
                  total: z
                    .int()
                    .meta({ description: 'Total value for all units of the item in cents.' })
                    .exactOptional(),
                })
                .meta({ description: 'Price information for all units of a specific item.' })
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
                    name: z.string().meta({ description: 'Price tag name.' }).exactOptional(),
                    rawValue: z.int().meta({ description: 'Price tag raw value.' }).exactOptional(),
                    value: z.int().meta({ description: 'Price tag value.' }).exactOptional(),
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
                  description: 'Object, where each field is an ID from `productCategoryIds`.',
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
              rewardValue: z.int().meta({ description: 'Reward value in cents.' }).exactOptional(),
              seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
              sellerChain: z
                .array(z.string().meta({ description: 'Seller.' }))
                .meta({
                  description:
                    'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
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
              uniqueId: z.string().meta({ description: 'Unique ID.' }).exactOptional(),
              unitMultiplier: z.int().meta({ description: 'Unit multiplier.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each item in the order.' })
          .exactOptional(),
        itemsOrdination: z
          .object({
            ascending: z
              .boolean()
              .meta({ description: 'Indicates whether the ordering is ascending.' })
              .exactOptional(),
            criteria: z
              .string()
              .meta({ description: 'Criteria adopted to order the items in the list.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Object containing information about the ordering of items within the orderForm.',
          })
          .exactOptional(),
        loggedIn: z
          .boolean()
          .meta({ description: 'Indicates whether the user is logged into the store.' })
          .exactOptional(),
        marketingData: z
          .object({
            coupon: z
              .string()
              .default('free-shipping')
              .meta({
                description:
                  'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
              })
              .exactOptional(),
            utmCampaign: z
              .string()
              .default('Black friday')
              .meta({ description: 'UTM campaign' })
              .exactOptional(),
            utmMedium: z
              .string()
              .default('CPC')
              .meta({ description: 'UTM medium.' })
              .exactOptional(),
            utmSource: z
              .string()
              .default('Facebook')
              .meta({ description: 'UTM source.' })
              .exactOptional(),
            utmiCampaign: z
              .string()
              .nullable()
              .default('utmi_campaign-example')
              .meta({ description: 'utmi_campaign (internal utm).' })
              .exactOptional(),
            utmiPage: z
              .string()
              .nullable()
              .default('utmi_page-example')
              .meta({ description: 'utmi_page (internal utm)' })
              .exactOptional(),
            utmiPart: z
              .string()
              .nullable()
              .default('utmi_part-example')
              .meta({ description: 'utmi_part (internal utm).' })
              .exactOptional(),
          })
          .meta({
            description:
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          })
          .exactOptional(),
        messages: z
          .array(z.any())
          .meta({
            description:
              'Array containing an object for each message generated by our servers while processing the request.',
          })
          .exactOptional(),
        openTextField: z
          .string()
          .nullable()
          .default('open-text-example')
          .meta({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1).',
          })
          .exactOptional(),
        orderFormId: z
          .string()
          .meta({ description: 'ID of the orderForm corresponding to a specific cart.' })
          .exactOptional(),
        paymentData: z
          .object({
            giftCards: z
              .array(
                z.object({
                  balance: z
                    .int()
                    .meta({ description: 'Gift card balance in cents.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Gift card ID.' }).exactOptional(),
                  inUse: z
                    .boolean()
                    .meta({ description: 'Indicates whether gift card is in use.' })
                    .exactOptional(),
                  isSpecialCard: z
                    .boolean()
                    .meta({ description: 'Indicates whether gift card is special.' })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Gift card name.' }).exactOptional(),
                  redemptionCode: z
                    .string()
                    .meta({ description: 'Gift card redemption code.' })
                    .exactOptional(),
                  value: z.int().meta({ description: 'Gift card value in cents.' }).exactOptional(),
                }),
              )
              .meta({ description: 'Gift card information, if it applies to the order.' })
              .exactOptional(),
            transactions: z
              .array(
                z.object({
                  isActive: z
                    .boolean()
                    .meta({ description: 'Indicates whether transaction is active.' })
                    .exactOptional(),
                  merchantName: z.string().meta({ description: 'Merchant name.' }).exactOptional(),
                  payments: z
                    .array(
                      z.object({
                        accountId: z.string().meta({ description: 'Account ID.' }).exactOptional(),
                        bin: z.string().meta({ description: 'Bin.' }).exactOptional(),
                        installments: z
                          .int()
                          .meta({ description: 'Number of installments.' })
                          .exactOptional(),
                        paymentSystem: z
                          .string()
                          .meta({ description: 'Payment system.' })
                          .exactOptional(),
                        referenceValue: z
                          .int()
                          .meta({
                            description:
                              'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                          })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({
                            description:
                              'Value including interest, in case it applies. Displayed in cents.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Information on each payment.' })
                    .exactOptional(),
                  sharedTransaction: z
                    .boolean()
                    .meta({ description: 'Indicates whather transaction is shared.' })
                    .exactOptional(),
                  transactionId: z
                    .string()
                    .meta({ description: 'Transaction ID.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information on each transaction pertinent to the order.' })
              .exactOptional(),
          })
          .meta({ description: "Information on the order's payment." })
          .exactOptional(),
        profileProvider: z.string().meta({ description: 'Profile provider.' }).exactOptional(),
        ratesAndBenefitsData: z
          .object({
            rateAndBenefitsIdentifiers: z
              .array(z.string())
              .meta({ description: 'List with rates and benefits identifiers.' })
              .exactOptional(),
            teaser: z
              .array(z.string())
              .meta({ description: 'List with rates and benefits teasers.' })
              .exactOptional(),
          })
          .meta({ description: 'Information on rates and benefits that apply to the order.' })
          .exactOptional(),
        salesChannel: z
          .string()
          .meta({
            description: 'Attribute created by the seller, in their VTEX store configuration.',
          })
          .exactOptional(),
        selectableGifts: z
          .array(z.any())
          .meta({ description: 'Array containing the data of the item selected as a gift.' })
          .exactOptional(),
        sellers: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Seller ID.' }).exactOptional(),
              logo: z.string().nullable().meta({ description: 'Seller logo.' }).exactOptional(),
              name: z.string().meta({ description: 'Seller name.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each seller.' })
          .exactOptional(),
        shippingData: z
          .object({
            address: z
              .object({
                addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                addressType: z
                  .string()
                  .meta({ description: 'Type of address. For example, `Residential` or `Pickup`.' })
                  .exactOptional(),
                city: z
                  .string()
                  .meta({ description: 'City of the shipping address.' })
                  .exactOptional(),
                complement: z
                  .string()
                  .nullable()
                  .meta({ description: 'Complement to the shipping address, in case it applies.' })
                  .exactOptional(),
                country: z
                  .string()
                  .meta({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  })
                  .exactOptional(),
                geoCoordinates: z
                  .array(z.number())
                  .meta({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  })
                  .exactOptional(),
                isDisposable: z
                  .boolean()
                  .meta({ description: 'Indicates whether address is disposable.' })
                  .exactOptional(),
                neighborhood: z
                  .string()
                  .meta({ description: 'Neighborhood of the shipping address.' })
                  .exactOptional(),
                number: z
                  .string()
                  .meta({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  })
                  .exactOptional(),
                postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                receiverName: z
                  .string()
                  .meta({ description: 'Name of the person who is going to receive the order.' })
                  .exactOptional(),
                reference: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .meta({ description: 'State of the shipping address.' })
                  .exactOptional(),
                street: z
                  .string()
                  .meta({ description: 'Street of the shipping address.' })
                  .exactOptional(),
              })
              .meta({ description: 'Address information.' })
              .exactOptional(),
            availableAddresses: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  addressType: z
                    .string()
                    .meta({
                      description: 'Type of address. For example, `Residential` or `Pickup`.',
                    })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ description: 'City of the shipping address.' })
                    .exactOptional(),
                  complement: z
                    .string()
                    .meta({
                      description: 'Complement to the shipping address, in case it applies.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    })
                    .exactOptional(),
                  geoCoordinates: z
                    .array(z.number())
                    .meta({
                      description:
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                    })
                    .exactOptional(),
                  isDisposable: z
                    .boolean()
                    .meta({ description: 'Indicates whether address is disposable.' })
                    .exactOptional(),
                  neighborhood: z
                    .string()
                    .meta({ description: 'Neighborhood of the shipping address.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                    })
                    .exactOptional(),
                  postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                  receiverName: z
                    .string()
                    .meta({ description: 'Name of the person who is going to receive the order.' })
                    .exactOptional(),
                  reference: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: 'State of the shipping address.' })
                    .exactOptional(),
                  street: z
                    .string()
                    .meta({ description: 'Street of the shipping address.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array with information on the available addresses for the order.',
              })
              .exactOptional(),
            logisticsInfo: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  deliveryChannels: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({ description: 'Delivery channel ID.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'List of available delivery channels.' })
                    .exactOptional(),
                  itemId: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                  itemIndex: z
                    .int()
                    .meta({
                      description:
                        'Index corresponding to the position of the object in the `items` array.',
                    })
                    .exactOptional(),
                  selectedDeliveryChannel: z
                    .string()
                    .meta({ description: 'Delivery channel selected by the customer.' })
                    .exactOptional(),
                  selectedSla: z
                    .string()
                    .meta({ description: 'SLA selected by the customer.' })
                    .exactOptional(),
                  shipsTo: z
                    .array(z.string().meta({ description: 'Three letter country code.' }))
                    .meta({ description: 'List of countries that the item may be shipped to.' })
                    .exactOptional(),
                  slas: z
                    .array(
                      z.object({
                        deliveryChannel: z
                          .string()
                          .meta({ description: 'Delivery channel.' })
                          .exactOptional(),
                        deliveryIds: z
                          .array(
                            z.object({
                              courierId: z
                                .string()
                                .meta({ description: 'Courier ID.' })
                                .exactOptional(),
                              courierName: z
                                .string()
                                .meta({ description: 'Courier name.' })
                                .exactOptional(),
                              dockId: z
                                .string()
                                .meta({ description: 'Warehouse ID.' })
                                .exactOptional(),
                              quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                              warehouseId: z
                                .string()
                                .meta({ description: 'Warehouse ID.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Information on each delivery ID.' })
                          .exactOptional(),
                        id: z.string().meta({ description: 'SLA ID.' }).exactOptional(),
                        listPrice: z
                          .int()
                          .meta({ description: 'List price in cents.' })
                          .exactOptional(),
                        lockTTL: z
                          .string()
                          .meta({ description: 'Estimate date of delivery.' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'SLA name.' }).exactOptional(),
                        pickupDistance: z
                          .int()
                          .meta({ description: 'Pickup point distance.' })
                          .exactOptional(),
                        pickupPointId: z
                          .string()
                          .nullable()
                          .meta({ description: 'Pickup point ID.' })
                          .exactOptional(),
                        pickupStoreInfo: z
                          .object({
                            additionalInfo: z
                              .string()
                              .nullable()
                              .meta({ description: 'Additional information.' })
                              .exactOptional(),
                            address: z
                              .object({
                                addressType: z
                                  .string()
                                  .meta({
                                    description:
                                      'Type of address. For example, `Residential` or `Pickup`.',
                                  })
                                  .exactOptional(),
                                city: z
                                  .string()
                                  .meta({ description: 'City of the shipping address.' })
                                  .exactOptional(),
                                complement: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Complement to the shipping address, in case it applies.',
                                  })
                                  .exactOptional(),
                                country: z
                                  .string()
                                  .meta({
                                    description:
                                      'Three letter ISO code of the country of the shipping address.',
                                  })
                                  .exactOptional(),
                                geoCoordinates: z
                                  .array(z.number())
                                  .meta({
                                    description:
                                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                  })
                                  .exactOptional(),
                                neighborhood: z
                                  .string()
                                  .meta({ description: 'Neighborhood of the shipping address.' })
                                  .exactOptional(),
                                number: z
                                  .string()
                                  .meta({
                                    description:
                                      'Number of the building, house or apartment in the shipping address.',
                                  })
                                  .exactOptional(),
                                postalCode: z
                                  .string()
                                  .meta({ description: 'Postal code.' })
                                  .exactOptional(),
                                reference: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                                  })
                                  .exactOptional(),
                                state: z
                                  .string()
                                  .meta({ description: 'State of the shipping address.' })
                                  .exactOptional(),
                                street: z
                                  .string()
                                  .meta({ description: 'Street of the shipping address.' })
                                  .exactOptional(),
                              })
                              .nullable()
                              .meta({ description: 'Address information.' })
                              .exactOptional(),
                            dockId: z
                              .string()
                              .nullable()
                              .meta({ description: 'Corresponding dock ID.' })
                              .exactOptional(),
                            friendlyName: z
                              .string()
                              .nullable()
                              .meta({ description: 'Friendly name.' })
                              .exactOptional(),
                            isPickupStore: z
                              .boolean()
                              .meta({ description: 'Indicates whether it is the pickup store.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Information on the pickup store.' })
                          .exactOptional(),
                        polygonName: z
                          .string()
                          .nullable()
                          .meta({ description: 'Polygon name.' })
                          .exactOptional(),
                        price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                        shippingEstimate: z
                          .string()
                          .meta({
                            description:
                              'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                          })
                          .exactOptional(),
                        shippingEstimateDate: z
                          .string()
                          .nullable()
                          .meta({ description: 'Shipping estimate date.' })
                          .exactOptional(),
                        tax: z.int().meta({ description: 'Tax in cents.' }).exactOptional(),
                        transitTime: z
                          .string()
                          .meta({
                            description:
                              'Transit time. For instance, "three business days" is represented `3bd`.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Information on available SLAs.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
              })
              .exactOptional(),
            selectedAddresses: z
              .array(
                z.object({
                  addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                  addressType: z
                    .string()
                    .meta({
                      description: 'Type of address. For example, `Residential` or `Pickup`.',
                    })
                    .exactOptional(),
                  city: z
                    .string()
                    .meta({ description: 'City of the shipping address.' })
                    .exactOptional(),
                  complement: z
                    .string()
                    .meta({
                      description: 'Complement to the shipping address, in case it applies.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description: 'Three letter ISO code of the country of the shipping address.',
                    })
                    .exactOptional(),
                  geoCoordinates: z
                    .array(z.number())
                    .meta({
                      description:
                        'Array containing two floats with geocoordinates, first longitude, then latitude.',
                    })
                    .exactOptional(),
                  isDisposable: z
                    .boolean()
                    .meta({ description: 'Indicates whether address is disposable.' })
                    .exactOptional(),
                  neighborhood: z
                    .string()
                    .meta({ description: 'Neighborhood of the shipping address.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({
                      description:
                        'Number of the building, house or apartment in the shipping address.',
                    })
                    .exactOptional(),
                  postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                  receiverName: z
                    .string()
                    .meta({ description: 'Name of the person who is going to receive the order.' })
                    .exactOptional(),
                  reference: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Complement that might help locate the shipping address more precisely in case of delivery.',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: 'State of the shipping address.' })
                    .exactOptional(),
                  street: z
                    .string()
                    .meta({ description: 'Street of the shipping address.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array with information on the selected addresses for the order.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Shipping information pertinent to the order.' })
          .exactOptional(),
        storeId: z.string().nullable().meta({ description: 'ID of the store.' }).exactOptional(),
        storePreferencesData: z
          .object({})
          .meta({
            description:
              "Object containing data from the store's configuration (stored in VTEX's License Manager).",
          })
          .exactOptional(),
        subscriptionData: z
          .object({})
          .nullable()
          .meta({ description: 'Subscription information.' })
          .exactOptional(),
        totalizers: z
          .array(z.any())
          .meta({
            description:
              'Array containing an object for each totalizer for the purchase. Totalizers contain the sum of values for a specific part of the order (e.g. Total item value, Total shipping value).',
          })
          .exactOptional(),
        userProfileId: z
          .string()
          .meta({ description: 'Unique ID associated with the customer profile.' })
          .exactOptional(),
        userType: z.string().nullable().meta({ description: 'User type.' }).exactOptional(),
        value: z
          .int()
          .meta({
            description:
              'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
          })
          .exactOptional(),
      }),
    ),
  patchApiCheckoutPubOrderFormOrderFormIdProfile: oc
    .route({
      method: 'PATCH',
      path: '/api/checkout/pub/orderForm/{orderFormId}/profile',
      tags: ['Shopping cart'],
      summary: 'Ignore profile data',
      description:
        'When a shopper provides an email address at Checkout, the platform tries to retrieve existing profile information for that email and add it to the shopping cart information. Use this request if you want to change this behavior for a given cart, meaning profile information will not be included in the order automattically.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure which represents a shopping cart and contains all information pertaining to it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\nNote that this request will only work if you have not sent the `clientProfileData` to the cart yet. Sending it to a cart that already has a `clientProfileData` should return a status `403 Forbidden` error, with an `Access denied` message.',
    })
    .input(
      z.object({
        orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a'),
        ignoreProfileData: z
          .boolean()
          .default(false)
          .meta({ description: 'Indicates whether profile data should be ignored.' })
          .exactOptional(),
      }),
    ),
  postApiCheckoutPubOrderFormOrderFormIdTransaction: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForm/{orderFormId}/transaction',
      tags: ['Order placement'],
      summary: 'Place order from an existing cart',
      description:
        'This endpoint places an order from an existing `orderForm` object, meaning an existing cart.\n\r\n\rAfter the creation of an order with this request, you have five minutes to send payment information and then request payment processing.',
    })
    .input(
      z.object({
        orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a'),
        interestValue: z
          .int()
          .default(0)
          .meta({ description: 'Interest rate to be used in case it applies.' }),
        optinNewsLetter: z
          .boolean()
          .default(false)
          .meta({ description: 'True if the shopper opted to receive the newsletter.' })
          .exactOptional(),
        referenceId: z
          .string()
          .default('41a22925298a4ddca95318131a25b000')
          .meta({
            description:
              'ID of the `orderForm` corresponding to the cart from which to place the order. This is the same as the `orderFormId` parameter.',
          }),
        referenceValue: z
          .int()
          .default(6800)
          .meta({
            description:
              'Reference value of the order for calculating interest if that is the case. Can be equal to the total value and does not separate cents. For example, $24.99 is represented `2499`.',
          }),
        savePersonalData: z
          .boolean()
          .default(false)
          .meta({
            description:
              "`true` if the shopper's data provided during checkout should be saved for future reference.",
          })
          .exactOptional(),
        value: z
          .int()
          .default(6800)
          .meta({
            description:
              'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
          }),
      }),
    )
    .output(z.object({})),
  postApiCheckoutPubOrderFormsSimulation: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForms/simulation',
      tags: ['Shopping cart'],
      summary: 'Cart simulation',
      description:
        'This endpoint is used to simulate a cart in VTEX Checkout.\r\n\r\nIt receives an **SKU ID**, the **quantity** of items in the cart and the ID of the **Seller**.\r\n\r\nIt sends back all information about the cart, such as the selling price of each item, rates and benefits data, payment and logistics info.\r\n\r\nThis is useful whenever you need to know the availability of fulfilling an order for a specific cart setting, since the API response will let you know the updated price, inventory and shipping data.\r\n\r\n**Important**: The fields (`sku id`, `quantity`, `seller`, `country`, `postalCode` and `geoCoordinates`) are just examples of content that you can simulate in your cart. You can add more fields to the request as per your need. Access the [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) guide to check the available fields.',
    })
    .input(
      z.object({
        RnbBehavior: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        sc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        country: z
          .string()
          .meta({
            description:
              'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
            examples: ['BRA'],
          })
          .exactOptional(),
        geoCoordinates: z
          .array(z.number().meta({ examples: [-47.924747467041016] }))
          .default([-47.924747467041016, -15.832582473754883])
          .meta({
            description:
              'Array containing two floats with geocoordinates, first longitude, then latitude.',
          })
          .exactOptional(),
        items: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ description: 'The SKU ID.', examples: ['1'] })
                .exactOptional(),
              quantity: z
                .int32()
                .meta({
                  description:
                    'The quantity of items of this specific SKU in the cart to be simulated.',
                  examples: [1],
                })
                .exactOptional(),
              seller: z
                .string()
                .meta({
                  description:
                    'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
                  examples: ['1'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array containing information about the SKUs inside the cart to be simulated.',
          })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({ description: 'Postal code.', examples: ['12345-000'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        country: z
          .string()
          .meta({ description: 'Three letter ISO code of the country of the shipping address.' })
          .exactOptional(),
        items: z
          .array(
            z.object({
              availability: z.string().meta({ description: 'Availability.' }).exactOptional(),
              id: z.string().meta({ description: 'ID of the item.' }).exactOptional(),
              listPrice: z.int().meta({ description: 'List price in cents.' }).exactOptional(),
              measurementUnit: z
                .string()
                .meta({ description: 'Measurement unit.' })
                .exactOptional(),
              offerings: z
                .array(z.any())
                .meta({ description: 'Array containing offering information.' })
                .exactOptional(),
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
              price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
              priceDefinition: z
                .object({
                  calculatedSellingPrice: z
                    .int()
                    .meta({ description: "Item's calculated unitary selling price in cents." })
                    .exactOptional(),
                  sellingPrices: z
                    .array(
                      z.object({
                        quantity: z
                          .int()
                          .meta({
                            description:
                              'Rounding quantity, meaning how many items are rounded to this value.',
                          })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({ description: 'Value in cents for that specific rounding.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                    })
                    .exactOptional(),
                  total: z
                    .int()
                    .meta({ description: 'Total value for all units of the item in cents.' })
                    .exactOptional(),
                })
                .meta({ description: 'Price information for all units of a specific item.' })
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
                    name: z.string().meta({ description: 'Price tag name.' }).exactOptional(),
                    owner: z
                      .string()
                      .meta({ description: 'Identification of the responsible for the price tag.' })
                      .exactOptional(),
                    rawValue: z.int().meta({ description: 'Price tag raw value.' }).exactOptional(),
                    value: z.int().meta({ description: 'Price tag value.' }).exactOptional(),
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
              quantity: z
                .int()
                .meta({ description: 'The quantity of the item the cart.' })
                .exactOptional(),
              requestIndex: z
                .int()
                .meta({ description: 'Request index information.' })
                .exactOptional(),
              rewardValue: z.int().meta({ description: 'Reward value in cents.' }).exactOptional(),
              seller: z
                .string()
                .meta({ description: 'The seller responsible for the SKU.' })
                .exactOptional(),
              sellerChain: z
                .array(z.string().meta({ description: 'Seller.' }))
                .meta({
                  description:
                    'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                })
                .exactOptional(),
              sellingPrice: z
                .int()
                .meta({
                  description:
                    'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
                })
                .exactOptional(),
              tax: z.int().meta({ description: 'Tax value in cents.' }).exactOptional(),
              unitMultiplier: z.int().meta({ description: 'Unit multiplier.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each item in the cart.' })
          .exactOptional(),
        logisticsInfo: z
          .array(
            z.object({
              addressId: z.string().nullable().meta({ description: 'Address ID.' }).exactOptional(),
              deliveryChannels: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Delivery channel ID.' }).exactOptional(),
                  }),
                )
                .meta({ description: 'List of available delivery channels.' })
                .exactOptional(),
              itemIndex: z
                .int()
                .meta({ description: 'Index of item in items array.' })
                .exactOptional(),
              itemMetadata: z
                .object({
                  items: z
                    .array(
                      z.object({
                        assemblyOptions: z
                          .object({
                            composition: z
                              .string()
                              .nullable()
                              .meta({ description: 'Composition information.' })
                              .exactOptional(),
                            id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                            inputValues: z
                              .object({})
                              .meta({ description: 'Input values information.' })
                              .exactOptional(),
                            name: z.string().meta({ description: 'Item name.' }).exactOptional(),
                            required: z
                              .boolean()
                              .meta({ description: 'Indicates whether the item is required.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Assembly options information.' })
                          .exactOptional(),
                        id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                        seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                      }),
                    )
                    .meta({
                      description: 'List of objects containing metadata on each item in the order.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Item metadata.' })
                .exactOptional(),
              messages: z
                .array(z.any())
                .meta({
                  description:
                    'Array containing an object for each message generated by our servers while processing the request.',
                })
                .exactOptional(),
              pickupPoints: z
                .array(z.any())
                .meta({ description: 'Array containing pickup points information.' })
                .exactOptional(),
              purchaseConditions: z
                .object({
                  itemPurchaseConditions: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                        listPrice: z
                          .int()
                          .meta({ description: 'List price in cents.' })
                          .exactOptional(),
                        price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                        seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                        sellerChain: z
                          .array(z.any())
                          .meta({
                            description:
                              'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                          })
                          .exactOptional(),
                        slas: z
                          .array(
                            z.object({
                              availableDeliveryWindows: z
                                .object({
                                  endDateUtc: z
                                    .string()
                                    .meta({
                                      description: 'Delivery window ending day and time in UTC.',
                                    })
                                    .exactOptional(),
                                  lisPrice: z
                                    .int()
                                    .meta({ description: 'Delivery window list price.' })
                                    .exactOptional(),
                                  price: z
                                    .int()
                                    .meta({ description: 'Delivery window price.' })
                                    .exactOptional(),
                                  startDateUtc: z
                                    .string()
                                    .meta({
                                      description: 'Delivery window starting day and time in UTC.',
                                    })
                                    .exactOptional(),
                                  tax: z
                                    .int()
                                    .meta({ description: 'Delivery window tax.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'This object contains information about the delivery window available to the shopper.',
                                })
                                .exactOptional(),
                              deliveryChannel: z
                                .string()
                                .meta({ description: 'Delivery channel.' })
                                .exactOptional(),
                              deliveryIds: z
                                .array(
                                  z.object({
                                    courierId: z
                                      .string()
                                      .meta({ description: 'Courier ID.' })
                                      .exactOptional(),
                                    courierName: z
                                      .string()
                                      .meta({ description: 'Courier name.' })
                                      .exactOptional(),
                                    dockId: z
                                      .string()
                                      .meta({ description: 'Warehouse ID.' })
                                      .exactOptional(),
                                    quantity: z
                                      .int()
                                      .meta({ description: 'Quantity.' })
                                      .exactOptional(),
                                    warehouseId: z
                                      .string()
                                      .meta({ description: 'Warehouse ID.' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Information on each delivery ID.' })
                                .exactOptional(),
                              deliveryWindow: z
                                .object({
                                  endDateUtc: z
                                    .string()
                                    .meta({
                                      description: 'Delivery window ending day and time in UTC.',
                                    })
                                    .exactOptional(),
                                  lisPrice: z
                                    .int()
                                    .meta({ description: 'Delivery window list price.' })
                                    .exactOptional(),
                                  price: z
                                    .int()
                                    .meta({ description: 'Delivery window price.' })
                                    .exactOptional(),
                                  startDateUtc: z
                                    .string()
                                    .meta({
                                      description: 'Delivery window starting day and time in UTC.',
                                    })
                                    .exactOptional(),
                                  tax: z
                                    .int()
                                    .meta({ description: 'Delivery window tax.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                                })
                                .exactOptional(),
                              id: z.string().meta({ description: 'SLA ID.' }).exactOptional(),
                              listPrice: z
                                .int()
                                .meta({ description: 'List price in cents.' })
                                .exactOptional(),
                              lockTTL: z
                                .string()
                                .meta({ description: 'Estimate date of delivery.' })
                                .exactOptional(),
                              name: z.string().meta({ description: 'SLA name.' }).exactOptional(),
                              pickupDistance: z
                                .int()
                                .meta({ description: 'Pickup point distance.' })
                                .exactOptional(),
                              pickupPointId: z
                                .string()
                                .nullable()
                                .meta({ description: 'Pickup point ID.' })
                                .exactOptional(),
                              pickupStoreInfo: z
                                .object({
                                  additionalInfo: z
                                    .string()
                                    .nullable()
                                    .meta({ description: 'Additional information.' })
                                    .exactOptional(),
                                  address: z
                                    .object({})
                                    .nullable()
                                    .meta({ description: 'Address information.' })
                                    .exactOptional(),
                                  dockId: z
                                    .string()
                                    .nullable()
                                    .meta({ description: 'Corresponding dock ID.' })
                                    .exactOptional(),
                                  friendlyName: z
                                    .string()
                                    .nullable()
                                    .meta({ description: 'Friendly name.' })
                                    .exactOptional(),
                                  isPickupStore: z
                                    .boolean()
                                    .meta({
                                      description: 'Indicates whether it is the pickup store.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Information on the pickup store.' })
                                .exactOptional(),
                              polygonName: z
                                .string()
                                .nullable()
                                .meta({ description: 'Polygon name.' })
                                .exactOptional(),
                              price: z
                                .int()
                                .meta({ description: 'Price in cents.' })
                                .exactOptional(),
                              shippingEstimate: z
                                .string()
                                .meta({
                                  description:
                                    'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                                })
                                .exactOptional(),
                              shippingEstimateDate: z
                                .string()
                                .nullable()
                                .meta({ description: 'Shipping estimate date.' })
                                .exactOptional(),
                              tax: z.int().meta({ description: 'Tax in cents.' }).exactOptional(),
                              transitTime: z
                                .string()
                                .meta({
                                  description:
                                    'Transit time. For instance, "three business days" is represented as `3bd`.',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Information on available SLAs.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'List of objects containing purchase condition information on each item in the order.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Purchase conditions information.' })
                .exactOptional(),
              quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
              selectedDeliveryChannel: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
                })
                .exactOptional(),
              selectedSla: z
                .string()
                .nullable()
                .meta({ description: 'Selected SLA. For example, `"normal"` or `"express"`.' })
                .exactOptional(),
              shipsTo: z
                .array(z.any())
                .meta({ description: 'List of countries that the item may be shipped to.' })
                .exactOptional(),
              slas: z
                .array(
                  z.object({
                    availableDeliveryWindows: z
                      .object({
                        endDateUtc: z
                          .string()
                          .meta({ description: 'Delivery window ending day and time in UTC.' })
                          .exactOptional(),
                        lisPrice: z
                          .int()
                          .meta({ description: 'Delivery window list price.' })
                          .exactOptional(),
                        price: z
                          .int()
                          .meta({ description: 'Delivery window price.' })
                          .exactOptional(),
                        startDateUtc: z
                          .string()
                          .meta({ description: 'Delivery window starting day and time in UTC.' })
                          .exactOptional(),
                        tax: z.int().meta({ description: 'Delivery window tax.' }).exactOptional(),
                      })
                      .meta({
                        description:
                          'This object contains information about the delivery window available to the shopper.',
                      })
                      .exactOptional(),
                    deliveryChannel: z
                      .string()
                      .meta({ description: 'Delivery channel.' })
                      .exactOptional(),
                    deliveryIds: z
                      .array(
                        z.object({
                          courierId: z
                            .string()
                            .meta({ description: 'Courier ID.' })
                            .exactOptional(),
                          courierName: z
                            .string()
                            .meta({ description: 'Courier name.' })
                            .exactOptional(),
                          dockId: z.string().meta({ description: 'Warehouse ID.' }).exactOptional(),
                          quantity: z.int().meta({ description: 'Quantity.' }).exactOptional(),
                          warehouseId: z
                            .string()
                            .meta({ description: 'Warehouse ID.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Information on each delivery ID.' })
                      .exactOptional(),
                    deliveryWindow: z
                      .object({
                        endDateUtc: z
                          .string()
                          .meta({ description: 'Delivery window ending day and time in UTC.' })
                          .exactOptional(),
                        lisPrice: z
                          .int()
                          .meta({ description: 'Delivery window list price.' })
                          .exactOptional(),
                        price: z
                          .int()
                          .meta({ description: 'Delivery window price.' })
                          .exactOptional(),
                        startDateUtc: z
                          .string()
                          .meta({ description: 'Delivery window starting day and time in UTC.' })
                          .exactOptional(),
                        tax: z.int().meta({ description: 'Delivery window tax.' }).exactOptional(),
                      })
                      .meta({
                        description:
                          'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                      })
                      .exactOptional(),
                    id: z.string().meta({ description: 'SLA ID.' }).exactOptional(),
                    listPrice: z
                      .int()
                      .meta({ description: 'List price in cents.' })
                      .exactOptional(),
                    lockTTL: z
                      .string()
                      .meta({ description: 'Estimate date of delivery.' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'SLA name.' }).exactOptional(),
                    pickupDistance: z
                      .int()
                      .meta({ description: 'Pickup point distance.' })
                      .exactOptional(),
                    pickupPointId: z
                      .string()
                      .nullable()
                      .meta({ description: 'Pickup point ID.' })
                      .exactOptional(),
                    pickupStoreInfo: z
                      .object({
                        additionalInfo: z
                          .string()
                          .nullable()
                          .meta({ description: 'Additional information.' })
                          .exactOptional(),
                        address: z
                          .object({})
                          .nullable()
                          .meta({ description: 'Address information.' })
                          .exactOptional(),
                        dockId: z
                          .string()
                          .nullable()
                          .meta({ description: 'Corresponding dock ID.' })
                          .exactOptional(),
                        friendlyName: z
                          .string()
                          .nullable()
                          .meta({ description: 'Friendly name.' })
                          .exactOptional(),
                        isPickupStore: z
                          .boolean()
                          .meta({ description: 'Indicates whether it is the pickup store.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Information on the pickup store.' })
                      .exactOptional(),
                    polygonName: z
                      .string()
                      .nullable()
                      .meta({ description: 'Polygon name.' })
                      .exactOptional(),
                    price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                    shippingEstimate: z
                      .string()
                      .meta({
                        description:
                          'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                      })
                      .exactOptional(),
                    shippingEstimateDate: z
                      .string()
                      .nullable()
                      .meta({ description: 'Shipping estimate date.' })
                      .exactOptional(),
                    tax: z.int().meta({ description: 'Tax in cents.' }).exactOptional(),
                    transitTime: z
                      .string()
                      .meta({
                        description:
                          'Transit time. For instance, "three business days" is represented as `3bd`.',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Information on available SLAs.' })
                .exactOptional(),
              subscriptionData: z
                .object({})
                .nullable()
                .meta({ description: 'Subscription information.' })
                .exactOptional(),
              totals: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Total ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Total name.' }).exactOptional(),
                    value: z.int().meta({ description: 'Total value.' }).exactOptional(),
                  }),
                )
                .meta({ description: 'Information on order totals.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Array with logistics information on each item of the `items` array in the `orderForm`.',
          })
          .exactOptional(),
        marketingData: z
          .object({})
          .nullable()
          .meta({
            description:
              'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          })
          .exactOptional(),
        paymentData: z
          .object({
            availableAccounts: z
              .array(z.any())
              .meta({ description: 'Available accounts.' })
              .exactOptional(),
            availableAssociations: z
              .object({})
              .meta({ description: 'Available associations.' })
              .exactOptional(),
            availableTokens: z
              .array(z.any())
              .meta({ description: 'Available tokens.' })
              .exactOptional(),
            giftCardMessages: z
              .array(z.any())
              .meta({ description: 'Array of gift card messages.' })
              .exactOptional(),
            giftCards: z
              .array(z.any())
              .meta({ description: 'Gift card information, if it applies to the order.' })
              .exactOptional(),
            installmentOptions: z
              .object({
                bin: z.string().nullable().meta({ description: 'Bin.' }).exactOptional(),
                installments: z
                  .object({
                    count: z.int().meta({ description: 'Count information.' }).exactOptional(),
                    hasInterestRate: z
                      .boolean()
                      .meta({ description: 'Indicates whether the payment has interest.' })
                      .exactOptional(),
                    interestRate: z
                      .int()
                      .meta({ description: 'Interest rate value.' })
                      .exactOptional(),
                    sellerMerchantInstallments: z
                      .array(z.any())
                      .meta({ description: 'Seller merchant installments information.' })
                      .exactOptional(),
                    total: z
                      .int()
                      .meta({
                        description:
                          'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
                      })
                      .exactOptional(),
                    value: z
                      .int()
                      .meta({
                        description:
                          'Value of the order without the interest rate. The value is shown without separating cents.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Installments information.' })
                  .exactOptional(),
                paymentGroupName: z
                  .string()
                  .meta({ description: 'Payment group name.' })
                  .exactOptional(),
                paymentName: z.string().meta({ description: 'Payment name.' }).exactOptional(),
                paymentSystem: z
                  .int()
                  .meta({ description: 'Payment system identification.' })
                  .exactOptional(),
                value: z
                  .int()
                  .meta({ description: 'Total value assigned to this payment.' })
                  .exactOptional(),
              })
              .meta({ description: 'Installment options information.' })
              .exactOptional(),
            paymentSystems: z
              .array(
                z.object({
                  availablePayments: z
                    .string()
                    .nullable()
                    .meta({ description: 'Availability of payment.' })
                    .exactOptional(),
                  description: z.string().meta({ description: 'Description.' }).exactOptional(),
                  displayDocument: z
                    .boolean()
                    .meta({ description: 'Indicates whether a document is shown.' })
                    .exactOptional(),
                  dueDate: z.string().meta({ description: 'Payment due date.' }).exactOptional(),
                  groupName: z
                    .string()
                    .meta({ description: 'Payment group name.' })
                    .exactOptional(),
                  id: z.int().meta({ description: 'Payment system ID.' }).exactOptional(),
                  isCustom: z
                    .boolean()
                    .meta({ description: 'Indicates whether it is custom.' })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Payment system name.' }).exactOptional(),
                  requiresAuthentication: z
                    .boolean()
                    .meta({ description: 'Indicates whether a authentication is required.' })
                    .exactOptional(),
                  requiresDocument: z
                    .boolean()
                    .meta({ description: 'Indicates whether a document is required.' })
                    .exactOptional(),
                  stringId: z.string().meta({ description: 'String ID.' }).exactOptional(),
                  template: z.string().meta({ description: 'Template.' }).exactOptional(),
                  validator: z
                    .object({})
                    .nullable()
                    .meta({ description: 'Payment system validator.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information on payment systems.' })
              .exactOptional(),
            payments: z
              .array(z.any())
              .meta({ description: 'Information on each payment.' })
              .exactOptional(),
          })
          .meta({ description: 'Payment data information.' })
          .exactOptional(),
        postalCode: z.string().nullable().meta({ description: 'Postal Code.' }).exactOptional(),
        ratesAndBenefitsData: z
          .object({
            rateAndBenefitsIdentifiers: z
              .array(z.any())
              .meta({ description: 'List with rates and benefits identifiers.' })
              .exactOptional(),
            teaser: z
              .array(z.any())
              .meta({ description: 'List with rates and benefits teasers.' })
              .exactOptional(),
          })
          .meta({ description: 'Information on rates and benefits that apply to the order.' })
          .exactOptional(),
        selectableGifts: z
          .array(z.any())
          .meta({ description: 'Array containing the data of the item selected as a gift.' })
          .exactOptional(),
      }),
    ),
  putApiCheckoutPubOrders: oc
    .route({
      method: 'PUT',
      path: '/api/checkout/pub/orders',
      tags: ['Order placement'],
      summary: 'Place order',
      description:
        'Places order without having any prior cart information. This means all information on items, client, payment and shipping must be sent in the body.\r\n\r\n>⚠️ The authentication of this endpoint is required if you are creating an order with an item that has an attachment that creates a Subscription. For more information, access [Subscriptions API](https://developers.vtex.com/docs/api-reference/subscriptions-api-v3).',
    })
    .input(
      z.object({
        sc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        clientProfileData: z
          .object({
            corporateDocument: z
              .string()
              .default('12345678000100')
              .meta({ description: 'Corporate document, if the customer is a legal entity.' })
              .exactOptional(),
            corporateName: z
              .string()
              .default('company-name')
              .meta({ description: 'Company name, if the customer is a legal entity.' })
              .exactOptional(),
            corporatePhone: z
              .string()
              .default('+551100988887777')
              .meta({ description: 'Corporate phone number, if the customer is a legal entity.' })
              .exactOptional(),
            document: z
              .string()
              .default('123456789')
              .meta({ description: 'Document number informed by the customer.' })
              .exactOptional(),
            documentType: z
              .string()
              .default('cpf')
              .meta({ description: 'Type of the document informed by the customer.' })
              .exactOptional(),
            email: z
              .string()
              .default('customer@examplemail.com')
              .meta({ description: "Customer's email address." }),
            firstName: z
              .string()
              .default('first-name')
              .meta({ description: "Customer's first name." })
              .exactOptional(),
            isCorporate: z
              .boolean()
              .default(false)
              .meta({ description: '`true` if the customer is a legal entity.' })
              .exactOptional(),
            lastName: z
              .string()
              .default('last-name')
              .meta({ description: "Customer's last name." })
              .exactOptional(),
            phone: z
              .string()
              .default('+55110988887777')
              .meta({ description: "Customer's phone number." })
              .exactOptional(),
            stateInscription: z
              .string()
              .default('12345678')
              .meta({ description: 'State inscription, if the customer is a legal entity.' })
              .exactOptional(),
            tradeName: z
              .string()
              .default('trade-name')
              .meta({ description: 'Trade name, if the customer is a legal entity.' })
              .exactOptional(),
          })
          .meta({
            description:
              "Customer's profile information. The `email` functions as a customer's ID.\n\r\n\rFor customers already in your database, sending only the email address is enough to register the order to the shopper’s existing account.\n\r\n\r> If the shopper exists in you database but is not logged in, sending other profile information along with the email will cause the platform to fail placing the order. This happens because this action is interpreted as an attempt to edit profile data, which is not possible unless the customer is logged in to the store.",
          }),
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
                        .string()
                        .meta({ description: 'Service identifier.', examples: ['id-example'] })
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
                  .default('g')
                  .meta({ description: 'SKU measurement unit.' })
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
                        .default('1234abc-5678b-1234c')
                        .meta({ description: 'Price tag identifier.' })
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
                        .default('discount@name-1234abc-5678b-1234c')
                        .meta({ description: 'Price tag name.' })
                        .exactOptional(),
                      rawValue: z
                        .int()
                        .default(-12)
                        .meta({ description: 'Price tag raw value.' })
                        .exactOptional(),
                      value: z
                        .int()
                        .default(-1200)
                        .meta({ description: 'Price tag value.' })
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
                  .default(1)
                  .meta({ description: 'SKU unit multiplier.' })
                  .exactOptional(),
              })
              .meta({ examples: [{ id: '123456789', quantity: 1, seller: '1' }] }),
          )
          .meta({
            description: "Array of objects containing information on each of the order's items.",
          }),
        marketingData: z
          .object({
            coupon: z
              .string()
              .default('free-shipping')
              .meta({
                description:
                  'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
              })
              .exactOptional(),
            utmCampaign: z
              .string()
              .default('Black friday')
              .meta({ description: 'UTM campaign' })
              .exactOptional(),
            utmMedium: z
              .string()
              .default('CPC')
              .meta({ description: 'UTM medium.' })
              .exactOptional(),
            utmSource: z
              .string()
              .default('Facebook')
              .meta({ description: 'UTM source.' })
              .exactOptional(),
            utmiCampaign: z
              .string()
              .default('utmi_campaign-exmaple')
              .meta({ description: 'utmi_campaign (internal utm)' })
              .exactOptional(),
            utmiPage: z
              .string()
              .default('utmi_page-example')
              .meta({ description: 'utmi_page (internal utm)' })
              .exactOptional(),
            utmiPart: z
              .string()
              .default('utmi_part-exmaple')
              .meta({ description: 'utmi_part (internal utm)' })
              .exactOptional(),
          })
          .exactOptional(),
        openTextField: z
          .string()
          .default('open-text-example')
          .meta({
            description:
              'Optional field meant to hold additional information about the order. We recommend using this field for text, not data formats such as `JSON` even if escaped. For that purpose, see [Creating customizable fields](https://developers.vtex.com/vtex-rest-api/docs/creating-customizable-fields-in-the-cart-with-checkout-api-1)',
          })
          .exactOptional(),
        paymentData: z
          .object({
            giftCardMessages: z
              .array(z.any().default('message-example'))
              .meta({ description: 'Array of gift card messages.' })
              .exactOptional(),
            giftCards: z
              .array(
                z.object({
                  balance: z
                    .int()
                    .meta({ description: 'Gift card balance.', examples: [500] })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'Gift card ID.',
                      examples: ['1390324156495k195pmab4rall3di'],
                    })
                    .exactOptional(),
                  inUse: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether gift card is in use.',
                      examples: [true],
                    })
                    .exactOptional(),
                  isSpecialCard: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether gift card is special.',
                      examples: [false],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Gift card name.', examples: ['name-example'] })
                    .exactOptional(),
                  redemptionCode: z
                    .string()
                    .meta({
                      description: 'Gift card redemption code.',
                      examples: ['HYUO-TEZZ-QFFT-HTFR'],
                    }),
                  value: z.int().meta({ description: 'Gift card value.', examples: [500] }),
                }),
              )
              .meta({ description: 'Gift card information, if it applies to the order.' })
              .exactOptional(),
            paymentSystems: z
              .array(
                z.object({
                  description: z
                    .string()
                    .default('description-example')
                    .meta({ description: 'Description.' })
                    .exactOptional(),
                  groupName: z
                    .string()
                    .meta({
                      description: 'Payment group name.',
                      examples: ['creditCardPaymentGroup'],
                    })
                    .exactOptional(),
                  id: z
                    .int()
                    .meta({ description: 'Payment system ID.', examples: [2] })
                    .exactOptional(),
                  isCustom: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Indicates whether it is custom.' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Payment system name.', examples: ['Visa'] })
                    .exactOptional(),
                  requiresDocument: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Indicates whether a document is required.' })
                    .exactOptional(),
                  selected: z
                    .boolean()
                    .default(false)
                    .meta({
                      description: 'Indicates whether this payment system has been selected.',
                    })
                    .exactOptional(),
                  stringId: z
                    .string()
                    .default('12345abc')
                    .meta({ description: 'String ID.' })
                    .exactOptional(),
                  template: z
                    .string()
                    .default('creditCardPaymentGroup-template')
                    .meta({ description: 'Template.' })
                    .exactOptional(),
                  validator: z
                    .object({
                      cardCodeMask: z
                        .string()
                        .meta({ description: 'Card code mask.', examples: ['999'] })
                        .exactOptional(),
                      cardCodeRegex: z
                        .string()
                        .meta({
                          description: 'Card code regular expression.',
                          examples: ['[^0-9]'],
                        })
                        .exactOptional(),
                      mask: z
                        .string()
                        .meta({ description: 'Validator mask.', examples: ['9999 9999 9999 9999'] })
                        .exactOptional(),
                      regex: z
                        .string()
                        .meta({ description: '', examples: ['^4'] })
                        .exactOptional(),
                      weights: z
                        .array(z.int())
                        .default([2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2])
                        .meta({ description: 'Weights.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Payment system validator.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information on payment systems.' })
              .exactOptional(),
            payments: z
              .array(
                z
                  .object({
                    accountId: z
                      .string()
                      .default('accountID-example')
                      .meta({ description: 'Account ID.' })
                      .exactOptional(),
                    bin: z
                      .string()
                      .default('2')
                      .meta({ description: 'Payment bin.' })
                      .exactOptional(),
                    installments: z
                      .int()
                      .default(2)
                      .meta({ description: 'Number of installments.' }),
                    paymentSystem: z
                      .string()
                      .default('12')
                      .meta({ description: 'Payment system.' }),
                    referenceValue: z
                      .int()
                      .default(16175)
                      .meta({
                        description:
                          'Reference value for calculating interest rates, in case it applies.',
                      }),
                    value: z
                      .int()
                      .default(16175)
                      .meta({ description: 'Value including interest, in case it applies.' }),
                  })
                  .meta({ description: '' }),
              )
              .meta({ description: 'Payment information.' }),
            updateStatus: z
              .string()
              .default('updated')
              .meta({
                description:
                  'Indicates whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
              })
              .exactOptional(),
          })
          .meta({ description: 'Payment infomation.' }),
        salesAssociateData: z
          .object({
            salesAssociateId: z
              .string()
              .default('seller123')
              .meta({
                description:
                  'Sales Associate (Seller) identification code. All information should be registered by the merchant. Maximum of 100 characters.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Sales Associate information.' })
          .exactOptional(),
        shippingData: z
          .object({
            address: z
              .object({
                addressId: z
                  .string()
                  .default('Home')
                  .meta({ description: 'Address ID.' })
                  .exactOptional(),
                addressType: z
                  .string()
                  .meta({
                    description:
                      'Type of address. For example, `Residential` or `Pickup`, among others.',
                    examples: ['residential'],
                  })
                  .exactOptional(),
                city: z
                  .string()
                  .default('Rio de Janeiro')
                  .meta({ description: 'City of the shipping address.' })
                  .exactOptional(),
                complement: z
                  .string()
                  .default('3rd floor')
                  .meta({ description: 'Complement to the shipping address in case it applies.' })
                  .exactOptional(),
                country: z
                  .string()
                  .default('BRA')
                  .meta({
                    description: 'Three letter ISO code of the country of the shipping address.',
                  })
                  .exactOptional(),
                geoCoordinates: z
                  .array(z.number().meta({ examples: [-47.924747467041016] }))
                  .default([-47.924747467041016, -15.832582473754883])
                  .meta({
                    description:
                      'Array containing two floats with geocoordinates, first longitude, then latitude.',
                  })
                  .exactOptional(),
                neighborhood: z
                  .string()
                  .default('Botafogo')
                  .meta({ description: 'Neighborhood of the shipping address.' })
                  .exactOptional(),
                number: z
                  .string()
                  .default('300')
                  .meta({
                    description:
                      'Number of the building, house or apartment in the shipping address.',
                  })
                  .exactOptional(),
                postalCode: z
                  .string()
                  .default('12345-000')
                  .meta({ description: 'Postal Code.' })
                  .exactOptional(),
                receiverName: z
                  .string()
                  .default('receiver-name')
                  .meta({ description: 'Name of the person who is going to receive the order.' })
                  .exactOptional(),
                reference: z
                  .string()
                  .default('Grey building')
                  .meta({
                    description:
                      'Complement that might help locate the shipping address more precisely in case of delivery.',
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .default('Rio de Janeiro')
                  .meta({ description: 'State of the shipping address.' })
                  .exactOptional(),
                street: z
                  .string()
                  .default('Praia de Botafogo')
                  .meta({ description: 'Street of the shipping address.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Shipping address.\n\r\n\rFor customers already in your data base, it is enough to send this object only with an `addressId`, which you may obtain from a [Cart simulation request](https://developers.vtex.com/vtex-rest-api/reference/shopping-cart#cartsimulation), for example.',
              })
              .exactOptional(),
            logisticsInfo: z
              .array(
                z.object({
                  deliveryWindow: z
                    .object({
                      endDateUtc: z
                        .string()
                        .default('2021-07-13T23:59:59+00:00')
                        .meta({ description: 'Delivery window ending day and time in UTC.' })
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
                        .default('2021-07-13T00:00:00+00:00')
                        .meta({ description: 'Delivery window starting day and time in UTC.' })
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
                    .default(0)
                    .meta({
                      description: 'Index of the item in the `items` array, starting from 0.',
                    }),
                  lockTTL: z
                    .string()
                    .default('8d')
                    .meta({ description: 'Logistics reservation waiting time.' })
                    .exactOptional(),
                  price: z
                    .int()
                    .default(1099)
                    .meta({
                      description:
                        "Shipping price for the item. Does not account for the whole order's shipping price.",
                    }),
                  selectedSla: z
                    .string()
                    .default('Express')
                    .meta({ description: 'Selected shipping option' }),
                  shippingEstimate: z
                    .string()
                    .default('7d')
                    .meta({ description: 'Estimated time until delivery for the item.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array of objects containing logistics information of each item.',
              })
              .exactOptional(),
            updateStatus: z
              .string()
              .default('updated')
              .meta({
                description:
                  'Indicate whether this object\'s information is up to date according to the order\'s items. An order can not be placed if `"outdated"`',
              })
              .exactOptional(),
          })
          .meta({ description: 'Shipping information.' }),
      }),
    )
    .output(
      z.object({
        orderForm: z
          .string()
          .nullable()
          .meta({
            description:
              'This is `null` since this request does not depend on any previously existing orderForm information in the platform.',
          })
          .exactOptional(),
        orders: z
          .array(
            z.object({
              allowCancelation: z
                .boolean()
                .meta({ description: 'Indicates whether cancelation is allowed.' })
                .exactOptional(),
              allowChangeSeller: z
                .boolean()
                .meta({ description: 'Indicates whether seller changing is allowed.' })
                .exactOptional(),
              allowEdition: z
                .boolean()
                .meta({ description: 'Indicates whether edition is allowed.' })
                .exactOptional(),
              checkedInPickupPointId: z
                .string()
                .nullable()
                .meta({ description: 'Checked in pickuppoint.' })
                .exactOptional(),
              clientProfileData: z
                .object({
                  corporateDocument: z
                    .string()
                    .nullable()
                    .meta({ description: 'Corporate document, if the customer is a legal entity.' })
                    .exactOptional(),
                  corporateName: z
                    .string()
                    .nullable()
                    .meta({ description: 'Company name, if the customer is a legal entity.' })
                    .exactOptional(),
                  corporatePhone: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Corporate phone number, if the customer is a legal entity.',
                    })
                    .exactOptional(),
                  customerClass: z
                    .string()
                    .nullable()
                    .meta({ description: 'Customer class.' })
                    .exactOptional(),
                  document: z
                    .string()
                    .meta({ description: 'Document informed by the customer.' })
                    .exactOptional(),
                  documentType: z
                    .string()
                    .meta({ description: 'Type of the document informed by the customer.' })
                    .exactOptional(),
                  email: z.string().meta({ description: 'Email address.' }).exactOptional(),
                  firstName: z.string().meta({ description: 'First name.' }).exactOptional(),
                  isCorporate: z
                    .boolean()
                    .meta({ description: 'Indicates whether the customer is a legal entity.' })
                    .exactOptional(),
                  lastName: z.string().meta({ description: 'Last name.' }).exactOptional(),
                  phone: z.string().meta({ description: 'Phone number.' }).exactOptional(),
                  profileCompleteOnLoading: z
                    .boolean()
                    .meta({ description: 'Indicates whether profile is complete on loading.' })
                    .exactOptional(),
                  profileErrorOnLoading: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Indicates whether profile presents error on loading.' })
                    .exactOptional(),
                  stateInscription: z
                    .string()
                    .nullable()
                    .meta({ description: 'State inscription, if the customer is a legal entity.' })
                    .exactOptional(),
                  tradeName: z
                    .string()
                    .nullable()
                    .meta({ description: 'Trade name, if the customer is a legal entity.' })
                    .exactOptional(),
                })
                .meta({ description: "Customer's profile information." })
                .exactOptional(),
              creationDate: z.string().meta({ description: 'Creation date.' }).exactOptional(),
              followUpEmail: z
                .string()
                .meta({ description: 'Follow up email address.' })
                .exactOptional(),
              hostName: z.string().meta({ description: 'Host name.' }).exactOptional(),
              isCheckedIn: z
                .boolean()
                .default(false)
                .meta({ description: 'Indicates whether order is checked in.' })
                .exactOptional(),
              isCompleted: z
                .boolean()
                .meta({ description: 'Indicates whether order is completed.' })
                .exactOptional(),
              isUserDataVisible: z
                .boolean()
                .meta({ description: 'Indicates whether user data is visible.' })
                .exactOptional(),
              itemMetadata: z
                .object({
                  items: z
                    .array(
                      z.object({
                        detailUrl: z.string().meta({ description: 'Detail URL.' }).exactOptional(),
                        ean: z
                          .string()
                          .nullable()
                          .meta({ description: 'European Article Number.' })
                          .exactOptional(),
                        id: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                        imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
                        name: z.string().meta({ description: 'Product name.' }).exactOptional(),
                        productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                        refId: z.string().meta({ description: 'Ref ID.' }).exactOptional(),
                        seller: z.string().meta({ description: 'Seller.' }).exactOptional(),
                        skuName: z.string().meta({ description: 'SKU name.' }).exactOptional(),
                      }),
                    )
                    .meta({
                      description: 'List of objects containing metadata on each item in the order.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Item metadata.' })
                .exactOptional(),
              items: z
                .array(
                  z.object({
                    additionalInfo: z
                      .object({
                        brandId: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                        brandName: z.string().meta({ description: 'Brand name.' }).exactOptional(),
                        dimension: z
                          .string()
                          .nullable()
                          .meta({ description: 'Dimension.' })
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
                          name: z.string().meta({ description: 'Service name.' }).exactOptional(),
                          price: z
                            .int()
                            .meta({ description: 'Service price in cents.' })
                            .exactOptional(),
                          type: z.string().meta({ description: 'Service type.' }).exactOptional(),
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
                    id: z.string().meta({ description: 'ID of the item.' }).exactOptional(),
                    imageUrl: z.string().meta({ description: 'Image URL.' }).exactOptional(),
                    isGift: z
                      .boolean()
                      .meta({ description: 'Indicates whether item is a gift.' })
                      .exactOptional(),
                    listPrice: z
                      .int()
                      .meta({ description: 'List price in cents.' })
                      .exactOptional(),
                    manualPrice: z
                      .int()
                      .nullable()
                      .meta({ description: 'Manual price in cents.' })
                      .exactOptional(),
                    manualPriceAppliedBy: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'User that applied the manual price, if that is the case.',
                      })
                      .exactOptional(),
                    manufacturerCode: z
                      .string()
                      .nullable()
                      .meta({ description: 'Manufacturer code.' })
                      .exactOptional(),
                    measurementUnit: z
                      .string()
                      .meta({ description: 'Measurement unit' })
                      .exactOptional(),
                    modalType: z
                      .string()
                      .nullable()
                      .meta({ description: 'Modal type.' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Product name.' }).exactOptional(),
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
                    price: z.int().meta({ description: 'Price in cents.' }).exactOptional(),
                    priceDefinition: z
                      .object({
                        calculatedSellingPrice: z
                          .int()
                          .meta({
                            description: "Item's calculated unitary selling price in cents.",
                          })
                          .exactOptional(),
                        sellingPrices: z
                          .array(
                            z.object({
                              quantity: z
                                .int()
                                .meta({
                                  description:
                                    'Rounding quantity, meaning how many items are rounded to this value.',
                                })
                                .exactOptional(),
                              value: z
                                .int()
                                .meta({ description: 'Value in cents for that specific rounding.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                          })
                          .exactOptional(),
                        total: z
                          .int()
                          .meta({ description: 'Total value for all units of the item in cents.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Price information for all units of a specific item.' })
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
                          name: z.string().meta({ description: 'Price tag name.' }).exactOptional(),
                          rawValue: z
                            .int()
                            .meta({ description: 'Price tag raw value.' })
                            .exactOptional(),
                          value: z.int().meta({ description: 'Price tag value.' }).exactOptional(),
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
                            description:
                              'Product category corresponding to the ID in the field key.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Object, where each field is an ID from `productCategoryIds`.',
                      })
                      .exactOptional(),
                    productCategoryIds: z
                      .string()
                      .meta({ description: 'Product category IDs.' })
                      .exactOptional(),
                    productId: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                    productRefId: z
                      .string()
                      .meta({ description: 'Product Ref ID.' })
                      .exactOptional(),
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
                    uniqueId: z.string().meta({ description: 'Unique ID.' }).exactOptional(),
                    unitMultiplier: z
                      .int()
                      .meta({ description: 'Unit multiplier' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Information on each item in the order.' })
                .exactOptional(),
              lastChange: z.string().meta({ description: 'Last change.' }).exactOptional(),
              merchantName: z
                .string()
                .nullable()
                .meta({ description: 'Merchant name.' })
                .exactOptional(),
              orderFormCreationDate: z
                .string()
                .meta({ description: '`orderForm` creation date.' })
                .exactOptional(),
              orderGroup: z
                .string()
                .meta({
                  description:
                    'Order group. Orders that involve different sellers are split into different orders of a same order group.',
                })
                .exactOptional(),
              orderId: z
                .string()
                .meta({ description: 'ID of the order in the Order Management System (OMS).' })
                .exactOptional(),
              paymentData: z
                .object({
                  giftCards: z
                    .array(
                      z.object({
                        balance: z
                          .int()
                          .meta({ description: 'Gift card balance in cents.' })
                          .exactOptional(),
                        id: z.string().meta({ description: 'Gift card ID.' }).exactOptional(),
                        inUse: z
                          .boolean()
                          .meta({ description: 'Indicates whether gift card is in use.' })
                          .exactOptional(),
                        isSpecialCard: z
                          .boolean()
                          .meta({ description: 'Indicates whether gift card is special.' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'Gift card name.' }).exactOptional(),
                        redemptionCode: z
                          .string()
                          .meta({ description: 'Gift card redemption code.' })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({ description: 'Gift card value in cents.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Gift card information, if it applies to the order.' })
                    .exactOptional(),
                  transactions: z
                    .array(
                      z.object({
                        isActive: z
                          .boolean()
                          .meta({ description: 'Indicates whether transaction is active.' })
                          .exactOptional(),
                        merchantName: z
                          .string()
                          .meta({ description: 'Merchant name.' })
                          .exactOptional(),
                        payments: z
                          .array(
                            z.object({
                              accountId: z
                                .string()
                                .meta({ description: 'Account ID.' })
                                .exactOptional(),
                              bin: z.string().meta({ description: 'Bin.' }).exactOptional(),
                              installments: z
                                .int()
                                .meta({ description: 'Number of installments.' })
                                .exactOptional(),
                              paymentSystem: z
                                .string()
                                .meta({ description: 'Payment system.' })
                                .exactOptional(),
                              referenceValue: z
                                .int()
                                .meta({
                                  description:
                                    'Reference value for calculating interest rates, in case it applies. Displayed in cents.',
                                })
                                .exactOptional(),
                              value: z
                                .int()
                                .meta({
                                  description:
                                    'Value including interest, in case it applies. Displayed in cents.',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Information on each payment.' })
                          .exactOptional(),
                        sharedTransaction: z
                          .boolean()
                          .meta({ description: 'Indicates whather transaction is shared.' })
                          .exactOptional(),
                        transactionId: z
                          .string()
                          .meta({ description: 'Transaction ID.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description: 'Information on each transaction pertinent to the order.',
                    })
                    .exactOptional(),
                })
                .meta({ description: "Information on the order's payment." })
                .exactOptional(),
              ratesAndBenefitsData: z
                .object({
                  rateAndBenefitsIdentifiers: z
                    .array(z.string())
                    .meta({ description: 'List with rates and benefits identifiers.' })
                    .exactOptional(),
                  teaser: z
                    .array(z.string())
                    .meta({ description: 'List with rates and benefits teasers.' })
                    .exactOptional(),
                })
                .meta({ description: 'Information on rates and benefits that apply to the order.' })
                .exactOptional(),
              roundingError: z.int().meta({ description: 'Rounding error.' }).exactOptional(),
              salesAssociateId: z
                .string()
                .meta({ description: 'Sales Associate (Seller) identification code.' })
                .exactOptional(),
              salesChannel: z.string().meta({ description: 'Sales channel.' }).exactOptional(),
              sellerOrderId: z
                .string()
                .nullable()
                .meta({ description: 'ID of the order in the seller.' })
                .exactOptional(),
              sellers: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Seller ID.' }).exactOptional(),
                    logo: z
                      .string()
                      .nullable()
                      .meta({ description: 'Seller logo.' })
                      .exactOptional(),
                    name: z.string().meta({ description: 'Seller name.' }).exactOptional(),
                  }),
                )
                .meta({ description: 'Information on each seller.' })
                .exactOptional(),
              shippingData: z
                .object({
                  address: z
                    .object({
                      addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                      addressType: z
                        .string()
                        .meta({
                          description: 'Type of address. For example, `Residential` or `Pickup`.',
                        })
                        .exactOptional(),
                      city: z
                        .string()
                        .meta({ description: 'City of the shipping address.' })
                        .exactOptional(),
                      complement: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Complement to the shipping address, in case it applies.',
                        })
                        .exactOptional(),
                      country: z
                        .string()
                        .meta({
                          description:
                            'Three letter ISO code of the country of the shipping address.',
                        })
                        .exactOptional(),
                      geoCoordinates: z
                        .array(z.number())
                        .meta({
                          description:
                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                        })
                        .exactOptional(),
                      isDisposable: z
                        .boolean()
                        .meta({ description: 'Indicates whether address is disposable.' })
                        .exactOptional(),
                      neighborhood: z
                        .string()
                        .meta({ description: 'Neighborhood of the shipping address.' })
                        .exactOptional(),
                      number: z
                        .string()
                        .meta({
                          description:
                            'Number of the building, house or apartment in the shipping address.',
                        })
                        .exactOptional(),
                      postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                      receiverName: z
                        .string()
                        .meta({
                          description: 'Name of the person who is going to receive the order.',
                        })
                        .exactOptional(),
                      reference: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                        })
                        .exactOptional(),
                      state: z
                        .string()
                        .meta({ description: 'State of the shipping address.' })
                        .exactOptional(),
                      street: z
                        .string()
                        .meta({ description: 'Street of the shipping address.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Address information.' })
                    .exactOptional(),
                  availableAddresses: z
                    .array(
                      z.object({
                        addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                        addressType: z
                          .string()
                          .meta({
                            description: 'Type of address. For example, `Residential` or `Pickup`.',
                          })
                          .exactOptional(),
                        city: z
                          .string()
                          .meta({ description: 'City of the shipping address.' })
                          .exactOptional(),
                        complement: z
                          .string()
                          .meta({
                            description: 'Complement to the shipping address, in case it applies.',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({
                            description:
                              'Three letter ISO code of the country of the shipping address.',
                          })
                          .exactOptional(),
                        geoCoordinates: z
                          .array(z.number())
                          .meta({
                            description:
                              'Array containing two floats with geocoordinates, first longitude, then latitude.',
                          })
                          .exactOptional(),
                        isDisposable: z
                          .boolean()
                          .meta({ description: 'Indicates whether address is disposable.' })
                          .exactOptional(),
                        neighborhood: z
                          .string()
                          .meta({ description: 'Neighborhood of the shipping address.' })
                          .exactOptional(),
                        number: z
                          .string()
                          .meta({
                            description:
                              'Number of the building, house or apartment in the shipping address.',
                          })
                          .exactOptional(),
                        postalCode: z
                          .string()
                          .meta({ description: 'Postal code.' })
                          .exactOptional(),
                        receiverName: z
                          .string()
                          .meta({
                            description: 'Name of the person who is going to receive the order.',
                          })
                          .exactOptional(),
                        reference: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Complement that might help locate the shipping address more precisely in case of delivery.',
                          })
                          .exactOptional(),
                        state: z
                          .string()
                          .meta({ description: 'State of the shipping address.' })
                          .exactOptional(),
                        street: z
                          .string()
                          .meta({ description: 'Street of the shipping address.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array with information on the available addresses for the order.',
                    })
                    .exactOptional(),
                  logisticsInfo: z
                    .array(
                      z.object({
                        addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                        deliveryChannels: z
                          .array(
                            z.object({
                              id: z
                                .string()
                                .meta({ description: 'Delivery channel ID.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'List of available delivery channels.' })
                          .exactOptional(),
                        itemId: z.string().meta({ description: 'Item ID.' }).exactOptional(),
                        itemIndex: z
                          .int()
                          .meta({
                            description:
                              'Index corresponding to the position of the object in the `items` array.',
                          })
                          .exactOptional(),
                        selectedDeliveryChannel: z
                          .string()
                          .meta({ description: 'Delivery channel selected by the customer.' })
                          .exactOptional(),
                        selectedSla: z
                          .string()
                          .meta({ description: 'SLA selected by the customer.' })
                          .exactOptional(),
                        shipsTo: z
                          .array(z.string().meta({ description: 'Three letter country code.' }))
                          .meta({
                            description: 'List of countries that the item may be shipped to.',
                          })
                          .exactOptional(),
                        slas: z
                          .array(
                            z.object({
                              deliveryChannel: z
                                .string()
                                .meta({ description: 'Delivery channel.' })
                                .exactOptional(),
                              deliveryIds: z
                                .array(
                                  z.object({
                                    courierId: z
                                      .string()
                                      .meta({ description: 'Courier ID.' })
                                      .exactOptional(),
                                    courierName: z
                                      .string()
                                      .meta({ description: 'Courier name.' })
                                      .exactOptional(),
                                    dockId: z
                                      .string()
                                      .meta({ description: 'Warehouse ID.' })
                                      .exactOptional(),
                                    quantity: z
                                      .int()
                                      .meta({ description: 'Quantity.' })
                                      .exactOptional(),
                                    warehouseId: z
                                      .string()
                                      .meta({ description: 'Warehouse ID.' })
                                      .exactOptional(),
                                  }),
                                )
                                .meta({ description: 'Information on each delivery ID.' })
                                .exactOptional(),
                              id: z.string().meta({ description: 'SLA ID.' }).exactOptional(),
                              listPrice: z
                                .int()
                                .meta({ description: 'List price in cents.' })
                                .exactOptional(),
                              lockTTL: z
                                .string()
                                .meta({ description: 'Estimate date of delivery.' })
                                .exactOptional(),
                              name: z.string().meta({ description: 'SLA name.' }).exactOptional(),
                              pickupDistance: z
                                .int()
                                .meta({ description: 'Pickup point distance.' })
                                .exactOptional(),
                              pickupPointId: z
                                .string()
                                .nullable()
                                .meta({ description: 'Pickup point ID.' })
                                .exactOptional(),
                              pickupStoreInfo: z
                                .object({
                                  additionalInfo: z
                                    .string()
                                    .nullable()
                                    .meta({ description: 'Additional information.' })
                                    .exactOptional(),
                                  address: z
                                    .object({
                                      addressType: z
                                        .string()
                                        .meta({
                                          description:
                                            'Type of address. For example, `Residential` or `Pickup`.',
                                        })
                                        .exactOptional(),
                                      city: z
                                        .string()
                                        .meta({ description: 'City of the shipping address.' })
                                        .exactOptional(),
                                      complement: z
                                        .string()
                                        .nullable()
                                        .meta({
                                          description:
                                            'Complement to the shipping address, in case it applies.',
                                        })
                                        .exactOptional(),
                                      country: z
                                        .string()
                                        .meta({
                                          description:
                                            'Three letter ISO code of the country of the shipping address.',
                                        })
                                        .exactOptional(),
                                      geoCoordinates: z
                                        .array(z.number())
                                        .meta({
                                          description:
                                            'Array containing two floats with geocoordinates, first longitude, then latitude.',
                                        })
                                        .exactOptional(),
                                      neighborhood: z
                                        .string()
                                        .meta({
                                          description: 'Neighborhood of the shipping address.',
                                        })
                                        .exactOptional(),
                                      number: z
                                        .string()
                                        .meta({
                                          description:
                                            'Number of the building, house or apartment in the shipping address.',
                                        })
                                        .exactOptional(),
                                      postalCode: z
                                        .string()
                                        .meta({ description: 'Postal code.' })
                                        .exactOptional(),
                                      reference: z
                                        .string()
                                        .nullable()
                                        .meta({
                                          description:
                                            'Complement that might help locate the shipping address more precisely in case of delivery.',
                                        })
                                        .exactOptional(),
                                      state: z
                                        .string()
                                        .meta({ description: 'State of the shipping address.' })
                                        .exactOptional(),
                                      street: z
                                        .string()
                                        .meta({ description: 'Street of the shipping address.' })
                                        .exactOptional(),
                                    })
                                    .nullable()
                                    .meta({ description: 'Address information.' })
                                    .exactOptional(),
                                  dockId: z
                                    .string()
                                    .nullable()
                                    .meta({ description: 'Corresponding dock ID.' })
                                    .exactOptional(),
                                  friendlyName: z
                                    .string()
                                    .nullable()
                                    .meta({ description: 'Friendly name.' })
                                    .exactOptional(),
                                  isPickupStore: z
                                    .boolean()
                                    .meta({
                                      description: 'Indicates whether it is the pickup store.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Information on the pickup store.' })
                                .exactOptional(),
                              polygonName: z
                                .string()
                                .nullable()
                                .meta({ description: 'Polygon name.' })
                                .exactOptional(),
                              price: z
                                .int()
                                .meta({ description: 'Price in cents.' })
                                .exactOptional(),
                              shippingEstimate: z
                                .string()
                                .meta({
                                  description:
                                    'Shipping estimate. For instance, Three business days will be represented `3bd`.',
                                })
                                .exactOptional(),
                              shippingEstimateDate: z
                                .string()
                                .nullable()
                                .meta({ description: 'Shipping estimate date.' })
                                .exactOptional(),
                              tax: z.int().meta({ description: 'Tax in cents.' }).exactOptional(),
                              transitTime: z
                                .string()
                                .meta({
                                  description:
                                    'Transit time. For instance, "three business days" is represented `3bd`.',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Information on available SLAs.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array with logistics information. Each object in this array corresponds to an object in the `items` array, based on the respective `itemIndex`.',
                    })
                    .exactOptional(),
                  selectedAddresses: z
                    .array(
                      z.object({
                        addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
                        addressType: z
                          .string()
                          .meta({
                            description: 'Type of address. For example, `Residential` or `Pickup`.',
                          })
                          .exactOptional(),
                        city: z
                          .string()
                          .meta({ description: 'City of the shipping address.' })
                          .exactOptional(),
                        complement: z
                          .string()
                          .meta({
                            description: 'Complement to the shipping address, in case it applies.',
                          })
                          .exactOptional(),
                        country: z
                          .string()
                          .meta({
                            description:
                              'Three letter ISO code of the country of the shipping address.',
                          })
                          .exactOptional(),
                        geoCoordinates: z
                          .array(z.number())
                          .meta({
                            description:
                              'Array containing two floats with geocoordinates, first longitude, then latitude.',
                          })
                          .exactOptional(),
                        isDisposable: z
                          .boolean()
                          .meta({ description: 'Indicates whether address is disposable.' })
                          .exactOptional(),
                        neighborhood: z
                          .string()
                          .meta({ description: 'Neighborhood of the shipping address.' })
                          .exactOptional(),
                        number: z
                          .string()
                          .meta({
                            description:
                              'Number of the building, house or apartment in the shipping address.',
                          })
                          .exactOptional(),
                        postalCode: z
                          .string()
                          .meta({ description: 'Postal code.' })
                          .exactOptional(),
                        receiverName: z
                          .string()
                          .meta({
                            description: 'Name of the person who is going to receive the order.',
                          })
                          .exactOptional(),
                        reference: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Complement that might help locate the shipping address more precisely in case of delivery.',
                          })
                          .exactOptional(),
                        state: z
                          .string()
                          .meta({ description: 'State of the shipping address.' })
                          .exactOptional(),
                        street: z
                          .string()
                          .meta({ description: 'Street of the shipping address.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array with information on the selected addresses for the order.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Shipping information pertinent to the order.' })
                .exactOptional(),
              state: z.string().nullable().meta({ description: 'State.' }).exactOptional(),
              storeId: z.string().nullable().meta({ description: 'Store ID.' }).exactOptional(),
              timeZoneCreationDate: z
                .string()
                .meta({ description: 'Time zone creation date.' })
                .exactOptional(),
              timeZoneLastChange: z
                .string()
                .meta({ description: 'Time zone last change.' })
                .exactOptional(),
              totals: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Total ID.' }).exactOptional(),
                    name: z.string().meta({ description: 'Total name.' }).exactOptional(),
                    value: z.int().meta({ description: 'Total value.' }).exactOptional(),
                  }),
                )
                .meta({ description: 'Information on order totals.' })
                .exactOptional(),
              userType: z.string().meta({ description: 'User type.' }).exactOptional(),
              value: z.int().meta({ description: 'Value of the order.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each of the orders created.' })
          .exactOptional(),
        transactionData: z
          .object({
            gatewayCallbackTemplatePath: z
              .string()
              .meta({
                description:
                  'Template of the gateway callback path, which may later be used to send information about the transaction.',
              })
              .exactOptional(),
            merchantTransactions: z
              .array(
                z.object({
                  id: z.string().meta({ description: 'ID of the seller.' }).exactOptional(),
                  merchantName: z
                    .string()
                    .meta({ description: 'Name of the merchant responsible for the sale.' })
                    .exactOptional(),
                  payments: z
                    .array(
                      z.object({
                        accountId: z
                          .string()
                          .nullable()
                          .meta({ description: 'Account ID.' })
                          .exactOptional(),
                        bin: z
                          .string()
                          .nullable()
                          .meta({ description: 'Payment bin.' })
                          .exactOptional(),
                        giftCardId: z
                          .string()
                          .nullable()
                          .meta({ description: 'Gift card ID.' })
                          .exactOptional(),
                        giftCardProvider: z
                          .string()
                          .nullable()
                          .meta({ description: 'Gift card provider.' })
                          .exactOptional(),
                        giftCardRedemptionCode: z
                          .string()
                          .nullable()
                          .meta({ description: 'Gift card redemption code.' })
                          .exactOptional(),
                        paymentSystem: z
                          .string()
                          .meta({ description: 'Payment system.' })
                          .exactOptional(),
                        referenceValue: z
                          .int()
                          .meta({
                            description: 'Reference value over which interests may be applied.',
                          })
                          .exactOptional(),
                        tokenId: z
                          .string()
                          .nullable()
                          .meta({ description: 'Token ID.' })
                          .exactOptional(),
                        value: z
                          .int()
                          .meta({ description: 'Total value to be paid in this payment.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description: 'Information on each payment pertinent to the transaction.',
                    })
                    .exactOptional(),
                  transactionId: z
                    .string()
                    .meta({ description: 'ID of the transaction in the platform.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information on each merchant transaction.' })
              .exactOptional(),
            receiverUri: z.string().meta({ description: 'Receiver URI.' }).exactOptional(),
          })
          .meta({ description: 'Information on each transaction pertinent to the order placed.' })
          .exactOptional(),
      }),
    ),
  getApiCheckoutPubPickupPoints: oc
    .route({
      method: 'GET',
      path: '/api/checkout/pub/pickup-points',
      tags: ['Fulfillment'],
      summary: 'List pickup points by location',
      description:
        'Retrieves information on pickup points close to a given location determined by geocoordinates or postal code.\n\r\n\rThe pickup points returned are not necessarily all active ones. Make sure to validate the information consumed by integrations.',
    })
    .input(
      z.object({
        geoCoordinates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                )
                .meta({ examples: [-47.924747467041016] }),
            ),
          )
          .default([-47.924747467041016, -15.832582473754883])
          .exactOptional(),
        postalCode: z.string().default('1234000').exactOptional(),
        countryCode: z.string().default('BRA').exactOptional(),
      }),
    ),
  getApiCheckoutPubPostalCodeCountryCodePostalCode: oc
    .route({
      method: 'GET',
      path: '/api/checkout/pub/postal-code/{countryCode}/{postalCode}',
      tags: ['Fulfillment'],
      summary: 'Get address by postal code',
      description:
        'Retrieves address information for a given postal code and country.\r\n\r\nThis request can be used to implement auto complete functionality when a customer needs to fill in an address.',
    })
    .input(
      z.object({
        countryCode: z.string().default('BRA'),
        postalCode: z.string().default('1234000'),
      }),
    ),
  getApiCheckoutPubProfiles: oc
    .route({
      method: 'GET',
      path: '/api/checkout/pub/profiles',
      tags: ['Cart attachments'],
      summary: 'Get client profile by email',
      description:
        "Retrieve a client's profile information by providing an email address.\n\r\n\rIf the response body fields are empty, the following situations may have occurred:\n\r\n\r1. There is no client registered with the email address provided in your store, or;\n\r2. Client profile is invalid or incomplete. For more information, see [SmartCheckout - Customer information automatic fill-in](https://help.vtex.com/en/tutorial/smartcheckout-customer-information-automatic-fill-in--2Nuu3xAFzdhIzJIldAdtan).\r\n\r\n>⚠️ The authentication of this endpoint can change depending on the customer context. If you are consulting information from a customer with a complete profile on the store, the response will return the customer's data masked. You can only access the customer data with an authenticated request.",
    })
    .input(z.object({ email: z.string().default('clark.kent@examplemail.com') }))
    .output(
      z.object({
        availableAccounts: z
          .array(z.string())
          .meta({ description: 'Available accounts.' })
          .exactOptional(),
        availableAddresses: z
          .array(
            z.object({
              addressId: z.string().meta({ description: 'Address ID.' }).exactOptional(),
              addressType: z.string().meta({ description: 'Address type.' }).exactOptional(),
              city: z.string().meta({ description: 'City of the address.' }).exactOptional(),
              complement: z
                .string()
                .nullable()
                .meta({ description: 'Complement to the address.' })
                .exactOptional(),
              country: z
                .string()
                .meta({ description: 'Country of the address. ISO three-letter code.' })
                .exactOptional(),
              geoCoordinates: z
                .array(z.number())
                .meta({
                  description:
                    'Array containing two floats with geocoordinates, first longitude, then latitude.',
                })
                .exactOptional(),
              isDisposable: z
                .boolean()
                .meta({ description: 'Indicates whether address is disposable.' })
                .exactOptional(),
              neighborhood: z
                .string()
                .meta({ description: 'Neighborhood of the address.' })
                .exactOptional(),
              number: z.string().meta({ description: 'Number of the address.' }).exactOptional(),
              receiverName: z
                .string()
                .meta({ description: 'Name of the receiver.' })
                .exactOptional(),
              reference: z
                .string()
                .nullable()
                .meta({ description: 'Reference that may help in the location of the address.' })
                .exactOptional(),
              state: z.string().meta({ description: 'State of the address.' }).exactOptional(),
              street: z.string().meta({ description: 'Street of the address.' }).exactOptional(),
            }),
          )
          .meta({ description: 'Information on each available address.' })
          .exactOptional(),
        isComplete: z
          .boolean()
          .meta({ description: 'Indicates whether customer profile is complete.' })
          .exactOptional(),
        profileProvider: z.string().meta({ description: 'Profile provider.' }).exactOptional(),
        userProfile: z
          .object({
            corporateDocument: z
              .string()
              .nullable()
              .meta({ description: 'Document. Used for corporate clients.' })
              .exactOptional(),
            corporateName: z
              .string()
              .nullable()
              .meta({ description: 'Name of the company. Used for corporate clients.' })
              .exactOptional(),
            corporatePhone: z
              .string()
              .nullable()
              .meta({ description: 'Telephone number. Used for corporate clients.' })
              .exactOptional(),
            customerClass: z
              .string()
              .nullable()
              .meta({ description: 'Customer class.' })
              .exactOptional(),
            document: z.string().meta({ description: 'Document.' }).exactOptional(),
            documentType: z.string().meta({ description: 'Document type.' }).exactOptional(),
            email: z.string().meta({ description: 'Email address.' }).exactOptional(),
            firstName: z.string().meta({ description: 'First name.' }).exactOptional(),
            isCorporate: z
              .boolean()
              .default(false)
              .meta({ description: 'Indicates whether client is corporate.' })
              .exactOptional(),
            lastName: z.string().meta({ description: 'Last name.' }).exactOptional(),
            phone: z.string().meta({ description: 'Telephone number.' }).exactOptional(),
            profileCompleteOnLoading: z
              .string()
              .nullable()
              .meta({ description: 'Profile complete when loading.' })
              .exactOptional(),
            profileErrorOnLoading: z
              .string()
              .nullable()
              .meta({ description: 'Profile error when loading.' })
              .exactOptional(),
            stateInscription: z
              .string()
              .nullable()
              .meta({ description: 'State inscription. Used for corporate clients.' })
              .exactOptional(),
            tradeName: z
              .string()
              .nullable()
              .meta({ description: 'Trade name. Used for corporate clients.' })
              .exactOptional(),
          })
          .meta({ description: 'Customer profile information.' })
          .exactOptional(),
        userProfileId: z
          .string()
          .meta({ description: 'Unique ID associated with the customer profile.' })
          .exactOptional(),
      }),
    ),
  getApiCheckoutPubRegionsRegionId: oc
    .route({
      method: 'GET',
      path: '/api/checkout/pub/regions/{regionId}',
      tags: ['Region'],
      summary: 'Get sellers by region or address',
      description:
        'Retrieve a list of sellers that cater to a specific region or address, according to your set up of our [regionalization feature](https://help.vtex.com/en/tutorial/setting-up-price-and-availability-of-skus-by-region--12ne58BmvYsYuGsimmugoc#). Learn more about [Region v2](https://developers.vtex.com/vtex-developer-docs/changelog/region-v2).\n\r\n\rTo access the list of sellers, you must choose one of the following methods:\n\r\n\r1. Send the identification of the list of sellers (`regionId`) as a path parameter through the URL. Or;\n\r2. Send the `country` (3-digit ISO code) and at least one of the two values (`postal Code` or `geo Coordinates`) as query parameters through the URL. For this method, it is also allowed to send both values (`postalCode` or `geoCoordinates`) in the same request.',
    })
    .input(
      z.object({
        regionId: z.string().meta({ examples: ['v2.1BB18CE648B5111D0933734ED83EC783'] }),
        country: z.string().default('BRA'),
        postalCode: z.string().default('1234000').exactOptional(),
        geoCoordinates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                )
                .meta({ examples: [-47.924747467041016] }),
            ),
          )
          .default([-47.924747467041016, -15.832582473754883])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'Region ID.' }).exactOptional(),
        sellers: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Seller ID.' }).exactOptional(),
              logo: z.string().nullable().meta({ description: 'Seller logo.' }).exactOptional(),
              name: z.string().meta({ description: 'Seller name.' }).exactOptional(),
            }),
          )
          .meta({
            description: 'Array with information on each seller retrieved for the given region.',
          })
          .exactOptional(),
      }),
    ),
  getApiCheckoutPvtConfigurationOrderForm: oc
    .route({
      method: 'GET',
      path: '/api/checkout/pvt/configuration/orderForm',
      tags: ['Configuration'],
      summary: 'Get orderForm configuration',
      description:
        'Retrieves the settings that are currently applied to every orderForm in the account.\n\r\n\rThese settings are defined by the request [Update orderForm configuration](https://developers.vtex.com/reference/configuration#updateorderformconfiguration).\n\r\n\rAlways use this request to retrieve the current configuration before performing an update. By doing so you ensure that you are modifying only the properties you want.',
    })
    .output(z.any()),
  postApiCheckoutPvtConfigurationOrderForm: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pvt/configuration/orderForm',
      tags: ['Configuration'],
      summary: 'Update orderForm configuration',
      description:
        'Determines settings that will apply to every orderForm in the account.\n\r\n\rFor example, if you create an app using this request, every orderForm of this account will have the custom fields created though it.\n\r\n\r**Important**: always retrieve the current configuration before performing an update to ensure that you are modifying only the properties you want. Otherwise, old values can be overwritten. To retrieve the current configuration, use the request [Get orderForm configuration](https://developers.vtex.com/reference#getorderformconfiguration).',
      successStatus: 204,
    })
    .input(UpdateorderFormconfigurationRequestSchema),
  getApiCheckoutPvtConfigurationWindowToChangeSeller: oc.route({
    method: 'GET',
    path: '/api/checkout/pvt/configuration/window-to-change-seller',
    tags: ['Configuration'],
    summary: 'Get window to change seller',
    description:
      'Retrieves a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rThe default period for this window is of 2 days, but it can be configured by the request Update window to change seller.',
  }),
  postApiCheckoutPvtConfigurationWindowToChangeSeller: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pvt/configuration/window-to-change-seller',
      tags: ['Configuration'],
      summary: 'Update window to change seller',
      description:
        'Updates a marketplace’s window to change seller, that is, the period when it is possible to choose another seller to fulfill a given order after the original seller has canceled it.\n\r\n\rIt is possible to check the current window using the request Get window to change seller.',
      successStatus: 201,
    })
    .input(WaitingTimeSchema),
  getCheckoutChangeToAnonymousUserOrderFormId: oc
    .route({
      method: 'GET',
      path: '/checkout/changeToAnonymousUser/{orderFormId}',
      tags: ['Shopping cart'],
      summary: 'Remove all personal data',
      description:
        'This call removes all user information, making a cart anonymous while leaving the items.\r\n\r\nThe [orderForm](https://developers.vtex.com/docs/guides/orderform-fields) is the data structure that represents a shopping cart and contains all information about it. Hence, the `orderFormId` is the identification code of a given cart.\r\n\r\nThis call works by creating a new orderForm, setting a new cookie, and returning a redirect 302 to the cart URL (`/checkout/#/orderform`).',
    })
    .input(z.object({ orderFormId: z.string().default('ede846222cd44046ba6c638442c3505a') })),
}
