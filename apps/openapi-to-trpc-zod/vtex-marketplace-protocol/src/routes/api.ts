import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiCheckoutPubOrderFormsSimulation: t.procedure
    .input(
      z
        .looseObject({
          affiliateId: z.string().default('MNF').exactOptional(),
          sc: z
            .int()
            .meta({ examples: [1] })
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
                .meta({
                  description: 'Document informed by the customer.',
                  examples: ['12345678900'],
                })
                .exactOptional(),
              documentType: z
                .string()
                .meta({
                  description: 'Type of the document informed by the customer.',
                  examples: ['cpf'],
                })
                .exactOptional(),
              email: z
                .string()
                .meta({ description: 'Email address.', examples: ['clark.kent@example.com'] })
                .exactOptional(),
              firstName: z
                .string()
                .meta({ description: 'First name.', examples: ['Clark'] })
                .exactOptional(),
              isCorporate: z
                .boolean()
                .meta({ description: 'Indicates whether the customer is a legal entity.' })
                .exactOptional(),
              lastName: z
                .string()
                .meta({ description: 'Last name.', examples: ['Kent'] })
                .exactOptional(),
              phone: z
                .string()
                .meta({ description: 'Phone number.', examples: ['+552199999999'] })
                .exactOptional(),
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
          isCheckedIn: z
            .boolean()
            .default(false)
            .meta({ description: 'Indicates whether order is checked in.' })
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
                .default('utmi_campaign-example')
                .meta({ description: 'utmi_campaign (internal utm).' })
                .exactOptional(),
              utmiPage: z
                .string()
                .default('utmi_page-example')
                .meta({ description: 'utmi_page (internal utm).' })
                .exactOptional(),
              utmiPart: z
                .string()
                .default('utmi_part-example')
                .meta({ description: 'utmi_part (internal utm).' })
                .exactOptional(),
            })
            .meta({
              description:
                'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
            })
            .exactOptional(),
          postalCode: z
            .string()
            .meta({ description: 'Postal code.', examples: ['12345-000'] })
            .exactOptional(),
          selectedSla: z
            .string()
            .meta({ description: 'SLA selected by the customer.', examples: ['Normal'] })
            .exactOptional(),
          storeId: z.string().nullable().meta({ description: 'ID of the store.' }).exactOptional(),
        })
        .refine((val) => ['id', 'quantity', 'seller'].every((key) => key in val)),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
