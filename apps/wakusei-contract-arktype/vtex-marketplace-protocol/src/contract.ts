import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  postApiCheckoutPubOrderFormsSimulation: oc
    .route({
      method: 'POST',
      path: '/api/checkout/pub/orderForms/simulation',
      tags: ['External Marketplace'],
      summary: 'Fulfillment simulation - External Marketplace',
      description:
        'This endpoint can be triggered by marketplaces to simulate the fulfillment of an item in the cart.\r\n\r\nThe fulfillment information is useful whenever you need to know the availability of fulfilling an order for a specific cart setting, since the API response will let you know the updated price, inventory and shipping data.',
    })
    .input(
      type({
        'affiliateId?': type('string'),
        'sc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
          'customerClass?': type('string | null').describe('Customer class.'),
          'document?': type('string').describe('Document informed by the customer.'),
          'documentType?': type('string').describe(
            'Type of the document informed by the customer.',
          ),
          'email?': type('string').describe('Email address.'),
          'firstName?': type('string').describe('First name.'),
          'isCorporate?': type('boolean').describe(
            'Indicates whether the customer is a legal entity.',
          ),
          'lastName?': type('string').describe('Last name.'),
          'phone?': type('string').describe('Phone number.'),
          'profileCompleteOnLoading?': type('boolean').describe(
            'Indicates whether profile is complete on loading.',
          ),
          'profileErrorOnLoading?': type('boolean | null').describe(
            'Indicates whether profile presents error on loading.',
          ),
          'stateInscription?': type('string | null').describe(
            'State inscription, if the customer is a legal entity.',
          ),
          'tradeName?': type('string | null').describe(
            'Trade name, if the customer is a legal entity.',
          ),
        }).describe("Customer's profile information."),
        'country?': type('string').describe(
          'Three letter ISO code of the country of the shipping address. This value must be sent along with the `postalCode` or `geoCoordinates` values.',
        ),
        'geoCoordinates?': type('number[]').describe(
          'Array containing two floats with geocoordinates, first longitude, then latitude.',
        ),
        'isCheckedIn?': type('boolean').describe('Indicates whether order is checked in.'),
        'items?': type(
          type({
            'id?': type('string').describe('The SKU ID.'),
            'quantity?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('The quantity of items of this specific SKU in the cart to be simulated.'),
            'seller?': type('string').describe(
              'The ID of the seller responsible for this SKU. This ID can be found in your VTEX Admin.',
            ),
          }),
        )
          .array()
          .describe('Array containing information about the SKUs inside the cart to be simulated.'),
        'marketingData?': type({
          'coupon?': type('string').describe(
            'Sending an existing coupon code in this field will return the corresponding discount in the purchase. Use the [cart simulation](https://developers.vtex.com/vtex-rest-api/reference/orderform#orderformsimulation) request to check which coupons might apply before placing the order.',
          ),
          'utmCampaign?': type('string').describe('UTM campaign'),
          'utmMedium?': type('string').describe('UTM medium.'),
          'utmSource?': type('string').describe('UTM source.'),
          'utmiCampaign?': type('string').describe('utmi_campaign (internal utm).'),
          'utmiPage?': type('string').describe('utmi_page (internal utm).'),
          'utmiPart?': type('string').describe('utmi_part (internal utm).'),
        }).describe(
          'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
        ),
        'postalCode?': type('string').describe('Postal code.'),
        'selectedSla?': type('string').describe('SLA selected by the customer.'),
        'storeId?': type('string | null').describe('ID of the store.'),
      }),
    )
    .output(
      type({
        'country?': type('string').describe(
          'Three letter ISO code of the country of the shipping address.',
        ),
        'items?': type(
          type({
            'availability?': type('string').describe('Availability.'),
            'id?': type('string').describe('ID of the item.'),
            'listPrice?': type('number.integer').describe('List price in cents.'),
            'measurementUnit?': type('string').describe('Measurement unit.'),
            'offerings?': type('unknown[]').describe('Array containing offering information.'),
            'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
            'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
            'price?': type('number.integer').describe('Price in cents.'),
            'priceDefinition?': type({
              'calculatedSellingPrice?': type('number.integer').describe(
                "Item's calculated unitary selling price in cents.",
              ),
              'sellingPrices?': type(
                type({
                  'quantity?': type('number.integer').describe(
                    'Rounding quantity, meaning how many items are rounded to this value.',
                  ),
                  'value?': type('number.integer').describe(
                    'Value in cents for that specific rounding.',
                  ),
                }),
              )
                .array()
                .describe(
                  'Array of objects, each containing value (in cents) and quantity for the different rounding instances that can be combined to form the correctly rounded total.',
                ),
              'total?': type('number.integer').describe(
                'Total value for all units of the item in cents.',
              ),
            }).describe('Price information for all units of a specific item.'),
            'priceTags?': type(
              type({
                'identifier?': type('string').describe('Price tag identifier.'),
                'isPercentual?': type('boolean').describe(
                  'Indicates whether price tag value is applied through a percentage.',
                ),
                'name?': type('string').describe('Price tag name.'),
                'owner?': type('string').describe(
                  'Identification of the responsible for the price tag.',
                ),
                'rawValue?': type('number.integer').describe('Price tag raw value.'),
                'value?': type('number.integer').describe('Price tag value.'),
              }),
            )
              .array()
              .describe(
                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              ),
            'priceValidUntil?': type('string').describe('Price expiration date and time.'),
            'quantity?': type('number.integer').describe('The quantity of the item the cart.'),
            'requestIndex?': type('number.integer').describe('Request index information.'),
            'rewardValue?': type('number.integer').describe('Reward value in cents.'),
            'seller?': type('string').describe('The seller responsible for the SKU.'),
            'sellerChain?': type(type('string').describe('Seller.'))
              .array()
              .describe(
                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              ),
            'sellingPrice?': type('number.integer').describe(
              'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
            ),
            'tax?': type('number.integer').describe('Tax value in cents.'),
            'unitMultiplier?': type('number.integer').describe('Unit multiplier.'),
          }),
        )
          .array()
          .describe('Information on each item in the cart.'),
        'logisticsInfo?': type(
          type({
            'addressId?': type('string | null').describe('Address ID.'),
            'deliveryChannels?': type(
              type({ 'id?': type('string').describe('Delivery channel ID.') }),
            )
              .array()
              .describe('List of available delivery channels.'),
            'itemIndex?': type('number.integer').describe('Index of item in items array.'),
            'itemMetadata?': type({
              'items?': type(
                type({
                  'assemblyOptions?': type({
                    'composition?': type('string | null').describe('Composition information.'),
                    'id?': type('string').describe('Item ID.'),
                    'inputValues?': type({}).describe('Input values information.'),
                    'name?': type('string').describe('Item name.'),
                    'required?': type('boolean').describe(
                      'Indicates whether the item is required.',
                    ),
                  }).describe('Assembly options information.'),
                  'id?': type('string').describe('Item ID.'),
                  'seller?': type('string').describe('Seller.'),
                }),
              )
                .array()
                .describe('List of objects containing metadata on each item in the order.'),
            }).describe('Item metadata.'),
            'messages?': type('unknown[]').describe(
              'Array containing an object for each message generated by our servers while processing the request.',
            ),
            'pickupPoints?': type('unknown[]').describe(
              'Array containing pickup points information.',
            ),
            'purchaseConditions?': type({
              'itemPurchaseConditions?': type(
                type({
                  'id?': type('string').describe('Item ID.'),
                  'listPrice?': type('number.integer').describe('List price in cents.'),
                  'price?': type('number.integer').describe('Price in cents.'),
                  'seller?': type('string').describe('Seller.'),
                  'sellerChain?': type('unknown[]').describe(
                    'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/en/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
                  ),
                  'slas?': type(
                    type({
                      'availableDeliveryWindows?': type({
                        'endDateUtc?': type('string').describe(
                          'Delivery window ending day and time in UTC.',
                        ),
                        'lisPrice?': type('number.integer').describe('Delivery window list price.'),
                        'price?': type('number.integer').describe('Delivery window price.'),
                        'startDateUtc?': type('string').describe(
                          'Delivery window starting day and time in UTC.',
                        ),
                        'tax?': type('number.integer').describe('Delivery window tax.'),
                      }).describe(
                        'This object contains information about the delivery window available to the shopper.',
                      ),
                      'deliveryChannel?': type('string').describe('Delivery channel.'),
                      'deliveryIds?': type(
                        type({
                          'courierId?': type('string').describe('Courier ID.'),
                          'courierName?': type('string').describe('Courier name.'),
                          'dockId?': type('string').describe('Warehouse ID.'),
                          'quantity?': type('number.integer').describe('Quantity.'),
                          'warehouseId?': type('string').describe('Warehouse ID.'),
                        }),
                      )
                        .array()
                        .describe('Information on each delivery ID.'),
                      'deliveryWindow?': type({
                        'endDateUtc?': type('string').describe(
                          'Delivery window ending day and time in UTC.',
                        ),
                        'lisPrice?': type('number.integer').describe('Delivery window list price.'),
                        'price?': type('number.integer').describe('Delivery window price.'),
                        'startDateUtc?': type('string').describe(
                          'Delivery window starting day and time in UTC.',
                        ),
                        'tax?': type('number.integer').describe('Delivery window tax.'),
                      }).describe(
                        'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                      ),
                      'id?': type('string').describe('SLA ID.'),
                      'listPrice?': type('number.integer').describe('List price in cents.'),
                      'lockTTL?': type('string').describe('Estimate date of delivery.'),
                      'name?': type('string').describe('SLA name.'),
                      'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
                      'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                      'pickupStoreInfo?': type({
                        'additionalInfo?':
                          type('string | null').describe('Additional information.'),
                        'address?': type(type({})).or('null').describe('Address information.'),
                        'dockId?': type('string | null').describe('Corresponding dock ID.'),
                        'friendlyName?': type('string | null').describe('Friendly name.'),
                        'isPickupStore?': type('boolean').describe(
                          'Indicates whether it is the pickup store.',
                        ),
                      }).describe('Information on the pickup store.'),
                      'polygonName?': type('string | null').describe('Polygon name.'),
                      'price?': type('number.integer').describe('Price in cents.'),
                      'shippingEstimate?': type('string').describe(
                        'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                      ),
                      'shippingEstimateDate?':
                        type('string | null').describe('Shipping estimate date.'),
                      'tax?': type('number.integer').describe('Tax in cents.'),
                      'transitTime?': type('string').describe(
                        'Transit time. For instance, "three business days" is represented as `3bd`.',
                      ),
                    }),
                  )
                    .array()
                    .describe('Information on available SLAs.'),
                }),
              )
                .array()
                .describe(
                  'List of objects containing purchase condition information on each item in the order.',
                ),
            }).describe('Purchase conditions information.'),
            'quantity?': type('number.integer').describe('Quantity.'),
            'selectedDeliveryChannel?': type('string | null').describe(
              'Delivery channel selected by the customer. For example, `"delivery"` or `"pickup-in-point"`.',
            ),
            'selectedSla?': type('string | null').describe(
              'Selected SLA. For example, `"normal"` or `"express"`.',
            ),
            'shipsTo?': type('unknown[]').describe(
              'List of countries that the item may be shipped to.',
            ),
            'slas?': type(
              type({
                'availableDeliveryWindows?': type({
                  'endDateUtc?': type('string').describe(
                    'Delivery window ending day and time in UTC.',
                  ),
                  'lisPrice?': type('number.integer').describe('Delivery window list price.'),
                  'price?': type('number.integer').describe('Delivery window price.'),
                  'startDateUtc?': type('string').describe(
                    'Delivery window starting day and time in UTC.',
                  ),
                  'tax?': type('number.integer').describe('Delivery window tax.'),
                }).describe(
                  'This object contains information about the delivery window available to the shopper.',
                ),
                'deliveryChannel?': type('string').describe('Delivery channel.'),
                'deliveryIds?': type(
                  type({
                    'courierId?': type('string').describe('Courier ID.'),
                    'courierName?': type('string').describe('Courier name.'),
                    'dockId?': type('string').describe('Warehouse ID.'),
                    'quantity?': type('number.integer').describe('Quantity.'),
                    'warehouseId?': type('string').describe('Warehouse ID.'),
                  }),
                )
                  .array()
                  .describe('Information on each delivery ID.'),
                'deliveryWindow?': type({
                  'endDateUtc?': type('string').describe(
                    'Delivery window ending day and time in UTC.',
                  ),
                  'lisPrice?': type('number.integer').describe('Delivery window list price.'),
                  'price?': type('number.integer').describe('Delivery window price.'),
                  'startDateUtc?': type('string').describe(
                    'Delivery window starting day and time in UTC.',
                  ),
                  'tax?': type('number.integer').describe('Delivery window tax.'),
                }).describe(
                  'In case of scheduled delivery, this object will contain information on the delivery window selected by the shopper.',
                ),
                'id?': type('string').describe('SLA ID.'),
                'listPrice?': type('number.integer').describe('List price in cents.'),
                'lockTTL?': type('string').describe('Estimate date of delivery.'),
                'name?': type('string').describe('SLA name.'),
                'pickupDistance?': type('number.integer').describe('Pickup point distance.'),
                'pickupPointId?': type('string | null').describe('Pickup point ID.'),
                'pickupStoreInfo?': type({
                  'additionalInfo?': type('string | null').describe('Additional information.'),
                  'address?': type(type({})).or('null').describe('Address information.'),
                  'dockId?': type('string | null').describe('Corresponding dock ID.'),
                  'friendlyName?': type('string | null').describe('Friendly name.'),
                  'isPickupStore?': type('boolean').describe(
                    'Indicates whether it is the pickup store.',
                  ),
                }).describe('Information on the pickup store.'),
                'polygonName?': type('string | null').describe('Polygon name.'),
                'price?': type('number.integer').describe('Price in cents.'),
                'shippingEstimate?': type('string').describe(
                  'Shipping estimate. For instance, "three business days" will be represented as `3bd`.',
                ),
                'shippingEstimateDate?': type('string | null').describe('Shipping estimate date.'),
                'tax?': type('number.integer').describe('Tax in cents.'),
                'transitTime?': type('string').describe(
                  'Transit time. For instance, "three business days" is represented as `3bd`.',
                ),
              }),
            )
              .array()
              .describe('Information on available SLAs.'),
            'subscriptionData?': type(type({})).or('null').describe('Subscription information.'),
            'totals?': type(
              type({
                'id?': type('string').describe('Total ID.'),
                'name?': type('string').describe('Total name.'),
                'value?': type('number.integer').describe('Total value.'),
              }),
            )
              .array()
              .describe('Information on order totals.'),
          }),
        )
          .array()
          .describe(
            'Array with logistics information on each item of the `items` array in the `orderForm`.',
          ),
        'marketingData?': type(type({}))
          .or('null')
          .describe(
            'Object containing promotion data such as coupon tracking information and internal or external UTMs.',
          ),
        'paymentData?': type({
          'availableAccounts?': type('unknown[]').describe('Available accounts.'),
          'availableAssociations?': type({}).describe('Available associations.'),
          'availableTokens?': type('unknown[]').describe('Available tokens.'),
          'giftCardMessages?': type('unknown[]').describe('Array of gift card messages.'),
          'giftCards?': type('unknown[]').describe(
            'Gift card information, if it applies to the order.',
          ),
          'installmentOptions?': type({
            'bin?': type('string | null').describe('Bin.'),
            'installments?': type({
              'count?': type('number.integer').describe('Count information.'),
              'hasInterestRate?': type('boolean').describe(
                'Indicates whether the payment has interest.',
              ),
              'interestRate?': type('number.integer').describe('Interest rate value.'),
              'sellerMerchantInstallments?': type('unknown[]').describe(
                'Seller merchant installments information.',
              ),
              'total?': type('number.integer').describe(
                'Total value of the order without separating cents. For example, $24.99 is represented `2499`.',
              ),
              'value?': type('number.integer').describe(
                'Value of the order without the interest rate. The value is shown without separating cents.',
              ),
            }).describe('Installments information.'),
            'paymentGroupName?': type('string').describe('Payment group name.'),
            'paymentName?': type('string').describe('Payment name.'),
            'paymentSystem?': type('number.integer').describe('Payment system identification.'),
            'value?': type('number.integer').describe('Total value assigned to this payment.'),
          }).describe('Installment options information.'),
          'paymentSystems?': type(
            type({
              'availablePayments?': type('string | null').describe('Availability of payment.'),
              'description?': type('string').describe('Description.'),
              'displayDocument?': type('boolean').describe(
                'Indicates whether a document is shown.',
              ),
              'dueDate?': type('string').describe('Payment due date.'),
              'groupName?': type('string').describe('Payment group name.'),
              'id?': type('number.integer').describe('Payment system ID.'),
              'isCustom?': type('boolean').describe('Indicates whether it is custom.'),
              'name?': type('string').describe('Payment system name.'),
              'requiresAuthentication?': type('boolean').describe(
                'Indicates whether a authentication is required.',
              ),
              'requiresDocument?': type('boolean').describe(
                'Indicates whether a document is required.',
              ),
              'stringId?': type('string').describe('String ID.'),
              'template?': type('string').describe('Template.'),
              'validator?': type(type({})).or('null').describe('Payment system validator.'),
            }),
          )
            .array()
            .describe('Information on payment systems.'),
          'payments?': type('unknown[]').describe('Information on each payment.'),
        }).describe('Payment data information.'),
        'postalCode?': type('string | null').describe('Postal Code.'),
        'ratesAndBenefitsData?': type({
          'rateAndBenefitsIdentifiers?': type('unknown[]').describe(
            'List with rates and benefits identifiers.',
          ),
          'teaser?': type('unknown[]').describe('List with rates and benefits teasers.'),
        }).describe('Information on rates and benefits that apply to the order.'),
        'selectableGifts?': type('unknown[]').describe(
          'Array containing the data of the item selected as a gift.',
        ),
      }),
    ),
  postPortalVtexcommercestableComBrApiMkpCategoryMapperCategoriesMarketplaceId: oc
    .route({
      method: 'POST',
      path: '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/categories/marketplace/{id}',
      tags: ['External Marketplace'],
      summary: 'Send Category Mapping to VTEX Mapper',
      description:
        "Mapping categories guarantees that the VTEX category tree has a correct association with the marketplace’s category tree. \n\nTo perform this association, VTEX made VTEX Mapper available. It is a tool integrated to the VTEX platform that allows the user to relate categories created in VTEX to categories from the marketplace. \n\nThis endpoint allows connectors to send the marketplace's category tree mapped in the integration. \n\nConnectors should send the payload compacted in .gzip format. \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).",
    })
    .input(
      type({
        id: type('string'),
        categories: type(
          type({
            'children?': type(
              type({
                children: type('unknown[] | null').describe(
                  'Grandchildren categories in the marketplace. Send as array of `ID`, `name` and `specifications`.',
                ),
                id: type('string').describe('ID of the child  category in the marketplace.'),
                name: type('string').describe('Name of the child  category in the marketplace.'),
                specifications: type(
                  type({
                    attributeName: type('string').describe(
                      'Name of the attribute sent as a specification.',
                    ),
                    attributeValues: type(
                      type({ valueName: type('string').describe('Name of the value') }).describe(
                        'Array of the multiple `valueNames` for the attribute specificied.',
                      ),
                    )
                      .array()
                      .describe('Values of the atttribute specified.'),
                    required: type('boolean').describe(
                      'If the specification is required, mark this flag as `true`. If not, mark it as `false`.',
                    ),
                  }).describe('Specifications of children categories.'),
                )
                  .array()
                  .describe('Specifications for the Product or SKU'),
              }),
            )
              .array()
              .describe(
                'Array with children categories in the marketplace, and their information.',
              ),
            'id?': type('string').describe('ID of the parent category in the marketplace.'),
            'name?': type('string').describe('Name of the parent category in the marketplace.'),
          }),
        )
          .array()
          .describe('Array with Marketplace parent categories and their information.'),
      }),
    ),
  postPortalVtexcommercestableComBrApiMkpCategoryMapperConnectorRegister: oc
    .route({
      method: 'POST',
      path: '/portal.vtexcommercestable.com.br/api/mkp-category-mapper/connector/register',
      tags: ['External Marketplace'],
      summary: 'VTEX Mapper Registration',
      description:
        'Mapping categories guarantees that the VTEX category tree has a correct association with the marketplace’s category tree. \n\nTo perform this association, VTEX made VTEX Mapper available. It is a tool integrated to the VTEX platform that allows the user to relate categories created in VTEX to categories from the marketplace. \n\nThis endpoint allows connectors to register the external marketplace integration in VTEX Mapper. \n\nIn case VTEX Mapper detects an error and the call fails, the connector should check if mandatory information was sent correctly. Ex. are URLs correctly registered in the properties categoryTreeEndPoint and mappingEndPoint? \n\nFor a detailed explanation of the steps required to develop a custom connector to become an external marketplace for VTEX sellers, check out our complete [External Marketplace Integration Guide](https://developers.vtex.com/vtex-rest-api/docs/external-marketplace-integration-guide).',
    })
    .input(
      type({
        an: type('string'),
        'CategoryTreeProcessingNotificationEndpoint?': type('string').describe(
          "The `CategoryTreeProcessingNotificationEndpoint` is optional, and should be an endpoint from the external marketplace, that will be notified after the marketplace's category tree is successfully processed or not.",
        ),
        categoryTreeEndPoint: type('string').describe(
          'Endpoint that returns categories and attributes according to VTEX  Mapper specifications.',
        ),
        displayName: type('string').describe(
          'Marketplace Name, that will be displayed in VTEX Mapper.',
        ),
        mappingEndPoint: type('string').describe(
          'Secure endpoint that will receive the category mapping sent by VTEX Mapper.',
        ),
        properties: type({ allowsRemap: 'unknown' }).describe(
          'Refers to the `allowsRemap` property.',
        ),
      }),
    ),
  postAccountNameVtexcommercestableComBrApiOrderIntegrationOrders: oc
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
    .output(DeliverybysellerSchema),
  putAccountNameVtexcommercestableComBrApiOrderIntegrationOrdersStatus: oc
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
    .output(ApproveorderSchema),
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrders: oc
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
            'attachments?': type('string[]').describe(
              'Array containing information on attachments.',
            ),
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
              .describe(
                'Information on services sold along with the SKU. Example: a gift package.',
              ),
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
                'endDateUtc?': type('string').describe(
                  'Delivery window ending day and time in UTC.',
                ),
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
    ),
  postAccountNameEnvironmentComBrApiFulfillmentPvtOrdersOrderIdFulfill: oc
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
    ),
  postFulfillmentEndpointPvtOrderFormsSimulation: oc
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
                      complement: type('string').describe(
                        'Complement of the pickup point address.',
                      ),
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
    ),
  postFulfillmentEndpointPvtOrders: oc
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
              .describe(
                'Information on services sold along with the SKU. Example: a gift package.',
              ),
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
                'endDateUtc?': type('string').describe(
                  'Scheduled delivery window end date in UTC.',
                ),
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
    ),
  postFulfillmentEndpointPvtOrdersOrderIdCancel: oc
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
    ),
  postFulfillmentEndpointPvtOrdersSellerOrderIdFulfill: oc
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
    ),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdCancel: oc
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
    ),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoice: oc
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
    ),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumber: oc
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
    ),
  postMarketplaceServicesEndpointPvtOrdersMarketplaceOrderIdInvoiceInvoiceNumberTracking: oc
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
    ),
}
