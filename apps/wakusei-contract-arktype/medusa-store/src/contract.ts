import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AuthCallbackResponseSchema,
  AuthProvidersListResponseSchema,
  AuthResponseSchema,
  AuthStoreSessionResponseSchema,
  SearchResultMetadataSchema,
  StoreCartResponseSchema,
  StoreCartSchema,
  StoreClaimStoreCreditAccountResponseSchema,
  StoreCollectionResponseSchema,
  StoreCollectionSchema,
  StoreCreateReturnItemSchema,
  StoreCreateReturnShippingSchema,
  StoreCurrencyListResponseSchema,
  StoreCurrencyResponseSchema,
  StoreCustomerAddressListResponseSchema,
  StoreCustomerAddressResponseSchema,
  StoreCustomerResponseSchema,
  StoreCustomerSchema,
  StoreLocaleListResponseSchema,
  StoreOrderResponseSchema,
  StoreOrderSchema,
  StorePaymentCollectionResponseSchema,
  StorePaymentProviderSchema,
  StoreProductCategoryListResponseSchema,
  StoreProductCategoryResponseSchema,
  StoreProductListResponseSchema,
  StoreProductOptionResponseSchema,
  StoreProductOptionSchema,
  StoreProductResponseSchema,
  StoreProductTagListResponseSchema,
  StoreProductTagResponseSchema,
  StoreProductTypeListResponseSchema,
  StoreProductTypeResponseSchema,
  StoreProductVariantSchema,
  StoreRegionSchema,
  StoreReturnReasonResponseSchema,
  StoreReturnReasonSchema,
  StoreReturnResponseSchema,
  StoreShippingOptionListResponseSchema,
  StoreShippingOptionResponseSchema,
  StoreStoreCreditAccountResponseSchema,
  StoreStoreCreditAccountsResponseSchema,
} from './components'

export const contract = {
  postAuthCustomerEmailpassVerificationConfirm: oc
    .route({
      method: 'POST',
      path: '/auth/customer/emailpass/verification/confirm',
      tags: ['Auth'],
      summary: "Verify the Customer's Email",
      description:
        "Verifies the customer's email using a token that is typically sent to their email address. This is used to confirm the customer's email during registration or authentication when [email verification is required](https://docs.medusajs.com/resources/commerce-modules/auth/auth-providers/emailpass). You can listen to the `auth.verification_requested` event in a subscriber and send an email to the customer with the verification token.",
    })
    .input(
      type({
        token: type('string').describe(
          "The verification token sent to the customer's email address.",
        ),
      }).describe("The details required to verify the customer's email."),
    ),
  getAuthCustomerProviders: oc
    .route({
      method: 'GET',
      path: '/auth/customer/providers',
      tags: ['Auth'],
      summary: 'List Auth Providers for Customers',
      description:
        'Retrieve a list of auth providers for the customer actor type. This is useful to show the authentication option for the available providers.',
    })
    .output(AuthProvidersListResponseSchema),
  postAuthCustomerAuthProvider: oc
    .route({
      method: 'POST',
      path: '/auth/customer/{auth_provider}',
      tags: ['Auth'],
      summary: 'Authenticate Customer',
      description:
        'Authenticate a customer and receive the JWT token to be used in the header of subsequent requests.\n\nWhen used with a third-party provider, such as Google, the request returns a `location` property. You redirect to the specified URL in your storefront to continue authentication with the third-party service.\n',
    })
    .input(type({ auth_provider: type('string') }))
    .output(type(AuthResponseSchema).or(AuthCallbackResponseSchema)),
  postAuthCustomerAuthProviderCallback: oc
    .route({
      method: 'POST',
      path: '/auth/customer/{auth_provider}/callback',
      tags: ['Auth'],
      summary: 'Validate Authentication Callback',
      description:
        "This API route is used by your storefront or frontend application when a third-party provider redirects to it after authentication. It validates the authentication with the third-party provider and, if successful, returns an authentication token. All query parameters received from the third-party provider, such as `code`, `state`, and `error`, must be passed as query parameters to this route.\nYou can decode the JWT token using libraries like [react-jwt](https://www.npmjs.com/package/react-jwt) in the storefront. If the decoded data doesn't  have an `actor_id` property, then you must register the customer using the Create Customer API route passing the token in the request's Authorization header.\n",
    })
    .input(type({ auth_provider: type('string') }))
    .output(AuthResponseSchema),
  postAuthCustomerAuthProviderRegister: oc
    .route({
      method: 'POST',
      path: '/auth/customer/{auth_provider}/register',
      tags: ['Auth'],
      summary: 'Retrieve Registration JWT Token',
      description:
        "This API route retrieves a registration JWT token of a customer that hasn't been registered yet. The token is used in the header of requests that create a customer.",
    })
    .input(type({ auth_provider: type('string') }))
    .output(AuthResponseSchema),
  postAuthCustomerAuthProviderResetPassword: oc
    .route({
      method: 'POST',
      path: '/auth/customer/{auth_provider}/reset-password',
      tags: ['Auth'],
      summary: 'Generate Reset Password Token for Customer',
      description:
        "Generate a reset password token for a customer. This API route doesn't reset the customer password or send them the reset instructions in a notification.\n\nInstead, This API route emits the `auth.password_reset` event, passing it the token as a payload. You can listen to that event in a subscriber as explained in [this guide](https://docs.medusajs.com/resources/commerce-modules/auth/reset-password), then send the customer a notification. The notification is sent using a [Notification Module Provider](https://docs.medusajs.com/resources/infrastructure-modules/notification), and it should have a URL that accepts a `token` query parameter, allowing the customer to reset their password from the storefront.\n\n\n Use the generated token to update the customer's password using the [Reset Password API route](https://docs.medusajs.com/api/store#auth_postactor_typeauth_providerupdate).\n",
      successStatus: 201,
    })
    .input(
      type({
        auth_provider: type('string'),
        identifier: type('string').describe(
          "The customer's identifier for the selected auth provider. For example, for the `emailpass` auth provider, the value is the customer's email.",
        ),
        'metadata?': type({}).describe(
          'Optional metadata to include with the reset password token generation request.',
        ),
      }),
    ),
  postAuthCustomerAuthProviderUpdate: oc
    .route({
      method: 'POST',
      path: '/auth/customer/{auth_provider}/update',
      tags: ['Auth'],
      summary: "Reset a Customer's Password",
      description:
        "Reset a customer's password using a reset-password token generated with the [Generate Reset Password Token API route](https://docs.medusajs.com/api/store#auth_postactor_typeauth_providerresetpassword). You pass the token as a bearer token in the request's Authorization header.",
    })
    .input(type({ auth_provider: type('string') }))
    .output(
      type({
        success: type('boolean').describe('Whether the password was reset successfully.'),
      }).describe("Details on the reset password's status."),
    ),
  postAuthMfaChallengesIdVerify: oc
    .route({
      method: 'POST',
      path: '/auth/mfa/challenges/{id}/verify',
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'Verify a Multi-Factor Authentication (MFA) Challenge',
      description:
        'Verify a multi-factor authentication (MFA) challenge issued during login. On success, this\ncompletes the authentication flow and returns a JWT token that can be used to authenticate\nsubsequent requests.\n',
    })
    .input(
      type({
        id: type('string'),
        method: type('string').describe(
          'The MFA method used to verify the challenge (for example, `totp` or `recovery-code`).',
        ),
        code: type('string').describe('The verification code generated by the chosen MFA method.'),
      }),
    ),
  getAuthMfaFactors: oc.route({
    method: 'GET',
    path: '/auth/mfa/factors',
    tags: ['Multi-Factor Authentication (MFA) Factors'],
    summary: 'List Multifactor Authentication (MFA) Factors',
    description:
      'Retrieve the list of multi-factor authentication (MFA) factors registered for the authenticated user,\nincluding both pending (not yet verified) and enabled factors.\n',
  }),
  postAuthMfaFactors: oc
    .route({
      method: 'POST',
      path: '/auth/mfa/factors',
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'Start Multi-Factor Authentication (MFA) Factor Enrollment',
      description:
        'Start the enrollment of a new multi-factor authentication (MFA) factor for the authenticated\nuser. The response contains the factor along with provider-specific setup data (such as a\nsecret and an `otpauth_url` for TOTP) that can be used to display a QR code. The factor must\nthen be verified via the verify endpoint before it can be used.\n',
    })
    .input(
      type({
        provider: type('string').describe(
          'The ID of the MFA provider to enroll the factor with (for example, `totp`).',
        ),
        'label?': type('string').describe(
          'A human-readable label to identify the factor (for example, the name of the authenticator app or device).',
        ),
        'issuer?': type('string').describe(
          'The issuer name shown in authenticator apps for this factor. Defaults to the application name when omitted.',
        ),
        'metadata?': type({}).describe(
          'Additional provider-specific data to associate with the factor.',
        ),
      }).describe('The details of the MFA factor to enroll.'),
    ),
  deleteAuthMfaFactorsId: oc
    .route({
      method: 'DELETE',
      path: '/auth/mfa/factors/{id}',
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'Disable a Multi-Factor Authentication (MFA) Factor',
      description:
        'Disable a multi-factor authentication (MFA) factor for the authenticated user. Once disabled,\nthe factor can no longer be used to verify MFA challenges. When disabling a recovery-code\nfactor, a valid recovery code must be provided in the request body.\n',
    })
    .input(
      type({
        id: type('string'),
        'method?': type('string').describe(
          'The MFA method used to authorize disabling the factor (for example, `recovery-code`).',
        ),
        'code?': type('string').describe(
          'The verification code associated with the provided `method`, used to confirm the disable action.',
        ),
      }),
    ),
  postAuthMfaFactorsIdVerify: oc
    .route({
      method: 'POST',
      path: '/auth/mfa/factors/{id}/verify',
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'Verify and Enable a Multi-Factor Authentication (MFA) Factor',
      description:
        'Verify a pending multi-factor authentication (MFA) factor by submitting a code generated from\nit. A successful verification enables the factor, after which it can be used to verify MFA\nchallenges during login.\n',
    })
    .input(
      type({
        id: type('string'),
        code: type('string').describe(
          'The verification code generated by the MFA factor (for example, the current TOTP code from the authenticator app).',
        ),
      }),
    ),
  postAuthMfaRecoveryCodes: oc
    .route({
      method: 'POST',
      path: '/auth/mfa/recovery-codes',
      tags: ['Multi-Factor Authentication (MFA) Factors'],
      summary: 'Generate Multi-Factor Authentication (MFA) Recovery Codes',
      description:
        'Generate a new set of single-use recovery codes for the authenticated user. Recovery codes can\nbe used to verify MFA challenges when the user does not have access to their primary MFA\nfactor. Generating new codes replaces any previously issued codes, so they should be stored in\na safe place. At least one enabled MFA factor is required to generate recovery codes.\n',
    })
    .input(
      type({
        'count?': type('number').describe(
          "The number of recovery codes to generate. Must be between 1 and 50. Defaults to the provider's configured value when omitted.",
        ),
      }).describe('The options to use when generating recovery codes.'),
    ),
  postAuthSession: oc
    .route({
      method: 'POST',
      path: '/auth/session',
      tags: ['Auth'],
      summary: 'Set Authentication Session',
      description:
        'Set the cookie session ID of a customer. The customer must be previously authenticated with the `/auth/customer/{provider}` API route first, as the JWT token is required in the header of the request.',
    })
    .output(AuthStoreSessionResponseSchema),
  deleteAuthSession: oc
    .route({
      method: 'DELETE',
      path: '/auth/session',
      tags: ['Auth'],
      summary: 'Delete Authentication Session',
      description: 'Deletes the cookie session ID previously set for authentication.',
    })
    .output(
      type({
        success: type('boolean').describe('Whether the session was deleted successfully.'),
      }).describe("The deletion's details."),
    ),
  postAuthTokenRefresh: oc
    .route({
      method: 'POST',
      path: '/auth/token/refresh',
      tags: ['Auth'],
      summary: 'Refresh Authentication Token',
      description:
        "Refresh the authentication token of a customer. This is useful after authenticating a customer with a third-party service to ensure the token holds the new user's details, or when you don't want customers to re-login every day.",
    })
    .output(AuthResponseSchema),
  postAuthVerificationConfirm: oc
    .route({
      method: 'POST',
      path: '/auth/verification/confirm',
      tags: ['Auth'],
      summary: 'Confirm Customer Verification',
      description:
        'Confirm a verification token of the customer. This API route is used as the last step part of the email verification flow. It can also be used for custom flows, such as phone number verification. Once successfully verified, a customer can complete their registration and log into their account.',
    })
    .input(
      type({
        code: type('string').describe(
          'The token, OTP, or any other code that was sent to the customer for verification.',
        ),
        'code_provider?': type('string').describe(
          'The provider to use for verification. This is optional. When not provided, the default `token` provider is used.',
        ),
      }).describe('The verification details'),
    ),
  postAuthVerificationRequest: oc
    .route({
      method: 'POST',
      path: '/auth/verification/request',
      tags: ['Auth'],
      summary: 'Request Customer Verification',
      description:
        'Create a verification request for a customer. This API route is used when a customer logs in, but their email requires verification. It can also be used for custom flows, such as phone number verification. Once successfully requested, a verification code will be generated and an `auth.verification_requested` event will be emitted. You can listen to this event and decide how to deliver the code to the customer.',
      successStatus: 201,
    })
    .input(
      type({
        entity_id: type('string').describe(
          'The identifier of the user or customer. For example, an email address.',
        ),
        entity_type: type('string').describe(
          'The type of identity being verified. For example, "email" or "phone_number".',
        ),
        code_provider: type('string').describe(
          'The provider to use to create the verification token or code. By default, Medusa provides a `token` provider that generates a random token. You can also implement your own provider to generate a code or OTP.',
        ),
        'metadata?': type({}).describe(
          'Custom key-value pairs that can be passed to the verification request. This is optional and can be used to store additional information related to the verification request.',
        ),
      }).describe('The verification request details'),
    ),
  postStoreCarts: oc
    .route({
      method: 'POST',
      path: '/store/carts',
      tags: ['Carts'],
      summary: 'Create Cart',
      description: 'Create a cart.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreCartResponseSchema),
  getStoreCartsId: oc
    .route({
      method: 'GET',
      path: '/store/carts/{id}',
      tags: ['Carts'],
      summary: 'Get a Cart',
      description:
        "Retrieve a cart by its ID. You can expand the cart's relations or select the fields that should be returned.",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreCartResponseSchema),
  postStoreCartsId: oc
    .route({
      method: 'POST',
      path: '/store/carts/{id}',
      tags: ['Carts'],
      summary: 'Update a Cart',
      description:
        "Update a cart's details. This unsets the payment methods chosen before, and the customer would have to choose them again. Also, if the customer has chosen a shipping method whose option isn't valid for the cart's shipping address anymore, the shipping method will be unset. For example, if the shipping option is valid only in the US geo zone, and the shipping address's country code is `DE`, the shipping method will be unset.",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(type({ cart: StoreCartSchema }).describe("The updated cart's details.")),
  postStoreCartsIdComplete: oc
    .route({
      method: 'POST',
      path: '/store/carts/{id}/complete',
      tags: ['Carts'],
      summary: 'Complete Cart',
      description: 'Complete a cart and place an order.',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(
      type(
        type({
          type: type('string').describe(
            'The type of the returned object. In this case, the order is returned because the cart was completed successfully.',
          ),
          order: StoreOrderSchema,
        }).describe("The created order's details."),
      ).or(
        type({
          type: type('string').describe(
            'The type of the returned object. In this case, the cart is returned because an error has occurred.',
          ),
          cart: StoreCartSchema,
          error: type({
            message: type('string').describe("The error's message."),
            name: type('string').describe("The error's name."),
            type: type('string').describe(
              "The error's type. Can be a [MedusaError type](https://docs.medusajs.com/learn/fundamentals/api-routes/errors#medusaerror-types) or `payment_authorization_error` or `payment_requires_more_error` for payment-related errors.\n",
            ),
          }).describe("The error's details."),
        }).describe('The details of why the cart completion failed.'),
      ),
    ),
  postStoreCartsIdCustomer: oc
    .route({
      method: 'POST',
      path: '/store/carts/{id}/customer',
      tags: ['Carts'],
      summary: "Change Cart's Customer to Logged-in Customer",
      description:
        "Change the cart's customer to the currently logged-in customer. This is useful when you create the cart for a guest customer, then they log in with their account.",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
        'additional_data?': type({}).describe(
          'Pass additional custom data to the API route. This data is passed to the underlying workflow under the `additional_data` parameter.',
        ),
      }),
    )
    .output(StoreCartResponseSchema),
  postStoreCartsIdGiftCards: oc
    .route({
      method: 'POST',
      path: '/store/carts/{id}/gift-cards',
      tags: ['Carts'],
      summary: 'Add Gift Card to Cart',
      description: 'Add a Gift Card to a cart',
    })
    .input(
      type({
        id: type('string'),
        'locale?': type('string'),
        code: type('string').describe("The gift card's code."),
      }),
    )
    .output(StoreCartResponseSchema),
  deleteStoreCartsIdGiftCards: oc
    .route({
      method: 'DELETE',
      path: '/store/carts/{id}/gift-cards',
      tags: ['Carts'],
      summary: 'Remove Gift Card from Cart',
      description: 'Remove a Gift Card from a cart.',
    })
    .input(
      type({
        id: type('string'),
        'locale?': type('string'),
        code: type('string').describe('The gift card code to remove from the cart.'),
      }),
    )
    .output(StoreCartResponseSchema),
  postStoreCartsIdLineItems: oc
    .route({
      method: 'POST',
      path: '/store/carts/{id}/line-items',
      tags: ['Carts'],
      summary: 'Add Line Item to Cart',
      description: 'Add a product variant as a line item in the cart.',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreCartResponseSchema),
  postStoreCartsIdLineItemsLineId: oc
    .route({
      method: 'POST',
      path: '/store/carts/{id}/line-items/{line_id}',
      tags: ['Carts'],
      summary: 'Update a Line Item in a Cart',
      description: "Update a line item's details in the cart.",
    })
    .input(
      type({
        id: type('string'),
        line_id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreCartResponseSchema),
  deleteStoreCartsIdLineItemsLineId: oc
    .route({
      method: 'DELETE',
      path: '/store/carts/{id}/line-items/{line_id}',
      tags: ['Carts'],
      summary: 'Remove Line Item from Cart',
      description: 'Remove a line item from a cart.',
    })
    .input(
      type({
        id: type('string'),
        line_id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(
      type(
        type({
          id: type('string').describe('The ID of the deleted line item.'),
          object: type('string').describe('The name of the deleted object.'),
          deleted: type('boolean').describe('Whether the item was deleted.'),
        }).describe("The deletion's details."),
      )
        .and(
          type({
            'parent?': StoreCartSchema.describe('The cart that the item belonged to.'),
          }).describe("The deletion's details."),
        )
        .describe("The deletion's details."),
    ),
  postStoreCartsIdPromotions: oc
    .route({
      method: 'POST',
      path: '/store/carts/{id}/promotions',
      tags: ['Carts'],
      summary: 'Add Promotions to Cart',
      description: 'Add a list of promotions to a cart.',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
        promo_codes: type(type('string').describe('A promotion code.'))
          .array()
          .describe('Promotion codes to add to the cart.'),
      }),
    )
    .output(StoreCartResponseSchema),
  deleteStoreCartsIdPromotions: oc
    .route({
      method: 'DELETE',
      path: '/store/carts/{id}/promotions',
      tags: ['Carts'],
      summary: 'Remove Promotions from Cart',
      description: 'Remove a list of promotions from a cart.',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
        promo_codes: type(type('string').describe('A promotion code to remove from the cart.'))
          .array()
          .describe('The promotion code to remove from the cart.'),
      }),
    )
    .output(type({ cart: StoreCartSchema }).describe("The cart's details.")),
  postStoreCartsIdShippingMethods: oc
    .route({
      method: 'POST',
      path: '/store/carts/{id}/shipping-methods',
      tags: ['Carts'],
      summary: 'Add Shipping Method to Cart',
      description:
        "Add a shipping method to a cart. Use this API route when the customer chooses their preferred shipping option.\n\nIf the chosen shipping option's `price_type` is `calculated`, its price is computed by the associated fulfillment provider when it's added to the cart. If the provider fails to calculate the price, this route returns an error.\n",
    })
    .input(
      type({
        id: type('string'),
        'locale?': type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    )
    .output(StoreCartResponseSchema),
  postStoreCartsIdStoreCredits: oc
    .route({
      method: 'POST',
      path: '/store/carts/{id}/store-credits',
      tags: ['Carts'],
      summary: 'Add Store Credit to Cart',
      description: 'Add a Store Credit to a cart',
    })
    .input(
      type({
        id: type('string'),
        'locale?': type('string'),
        amount: type('number').describe('The amount of store credits to add to the cart.'),
      }),
    )
    .output(StoreCartResponseSchema),
  postStoreCartsIdTaxes: oc
    .route({
      method: 'POST',
      path: '/store/carts/{id}/taxes',
      tags: ['Carts'],
      summary: 'Calculate Cart Taxes',
      description:
        "Calculate the cart's tax lines and amounts.\n\nMedusa recalculates a cart's tax lines automatically on cart changes when the cart's region has `automatic_taxes` enabled, so you typically don't need to use this route. Use this route to force a recalculation, such as when `automatic_taxes` is disabled, which also triggers a fresh calculation from your third-party tax provider, if you use one.",
    })
    .input(
      type({
        id: type('string'),
        'locale?': type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    )
    .output(StoreCartResponseSchema),
  getStoreCollections: oc
    .route({
      method: 'GET',
      path: '/store/collections',
      tags: ['Collections'],
      summary: 'List Collections',
      description:
        'Retrieve a list of collections. The collections can be filtered by fields such as `handle`. The collections can also be sorted or paginated.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'title?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a collection's title."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A title.')).array(),
              )
              .describe('Filter by collection titles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the collection's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the collection's update date."),
        'handle?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a collection's handle."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A handle.')).array(),
              )
              .describe('Filter by collection handles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'q?': type('string').describe(
          "Search term to filter the collection's searchable properties.",
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a collection's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("The collection's ID.")).array(),
              )
              .describe('Filter by collection IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'locale?': type('string'),
        'external_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a collection's external id."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A collection's external id.")).array(),
              )
              .describe('Filter by collection external ids.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe(
            'The number of items skipped before retrieving the returned items.',
          ),
          count: type('number').describe('The total number of items.'),
        }).describe('The paginated list of collections.'),
      ).and(
        type({
          collections: type(StoreCollectionSchema)
            .array()
            .describe("The collection's collections."),
        }).describe('The paginated list of collections.'),
      ),
    ),
  getStoreCollectionsId: oc
    .route({
      method: 'GET',
      path: '/store/collections/{id}',
      tags: ['Collections'],
      summary: 'Get a Collection',
      description:
        "Retrieve a collection by its ID. You can expand the collection's relations or select the fields that should be returned.",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreCollectionResponseSchema),
  getStoreCurrencies: oc
    .route({
      method: 'GET',
      path: '/store/currencies',
      tags: ['Currencies'],
      summary: 'List Currencies',
      description:
        'Retrieve a list of currencies. The currencies can be filtered by fields such as `code`. The currencies can also be sorted or paginated.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'q?': type('string').describe(
          "Search term to filter the currency's searchable properties.",
        ),
        'code?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a currency code.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A currency code.')).array(),
              )
              .describe('Filter by currency codes.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': type('string'),
      }),
    )
    .output(StoreCurrencyListResponseSchema),
  getStoreCurrenciesCode: oc
    .route({
      method: 'GET',
      path: '/store/currencies/{code}',
      tags: ['Currencies'],
      summary: 'Get a Currency',
      description:
        "Retrieve a currency by its code. You can expand the currency's relations or select the fields that should be returned.",
    })
    .input(
      type({
        code: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreCurrencyResponseSchema),
  postStoreCustomers: oc
    .route({
      method: 'POST',
      path: '/store/customers',
      tags: ['Customers'],
      summary: 'Register Customer',
      description:
        'Register a customer. Use the `/auth/customer/emailpass/register` API route first to retrieve the registration token and pass it in the header of the request.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': type('string'),
        'email?': type('string.email').describe("The customer's email."),
        'company_name?': type('string').describe("The customer's company name."),
        'first_name?': type('string').describe("The customer's first name."),
        'last_name?': type('string').describe("The customer's last name."),
        'phone?': type('string').describe("The customer's phone."),
        'metadata?': type({}).describe("The customer's metadata, can hold custom key-value pairs."),
      }),
    )
    .output(StoreCustomerResponseSchema),
  getStoreCustomersMe: oc
    .route({
      method: 'GET',
      path: '/store/customers/me',
      tags: ['Customers'],
      summary: 'Get Logged-in Customer',
      description:
        "Retrieve the logged-in customer. You can expand the customer's relations or select the fields that should be returned.",
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreCustomerResponseSchema),
  postStoreCustomersMe: oc
    .route({
      method: 'POST',
      path: '/store/customers/me',
      tags: ['Customers'],
      summary: 'Update Customer',
      description: "Update the logged-in customer's details.",
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': type('string'),
        'company_name?': type('string').describe("The customer's company name."),
        'first_name?': type('string').describe("The customer's first name."),
        'last_name?': type('string').describe("The customer's last name."),
        'phone?': type('string').describe("The customer's phone."),
        'metadata?': type({}).describe("The customer's metadata, can hold custom key-value pairs."),
      }),
    )
    .output(StoreCustomerResponseSchema),
  getStoreCustomersMeAddresses: oc
    .route({
      method: 'GET',
      path: '/store/customers/me/addresses',
      tags: ['Customers'],
      summary: "List Customer's Addresses",
      description:
        'Retrieve the addresses of the logged-in customer. The addresses can be filtered by fields such as `country_code`. The addresses can also be sorted or paginated.',
    })
    .input(
      type({
        'city?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a city.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A city.')).array(),
              )
              .describe('Filter by cities.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'postal_code?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a postal code.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A postal code.')).array(),
              )
              .describe('Filter by postal codes.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'country_code?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a country code.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A country code.')).array(),
              )
              .describe('Filter by country codes.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'q?': type('string').describe("Search term to filter the address's searchable properties."),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'locale?': type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("The customer's with deleted."),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    )
    .output(StoreCustomerAddressListResponseSchema),
  postStoreCustomersMeAddresses: oc
    .route({
      method: 'POST',
      path: '/store/customers/me/addresses',
      tags: ['Customers'],
      summary: 'Create Address for Logged-In Customer',
      description: 'Create an address for the logged-in customer.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': type('string'),
        'first_name?': type('string').describe("The customer's first name."),
        'last_name?': type('string').describe("The customer's last name."),
        'phone?': type('string').describe("The customer's phone."),
        'company?': type('string').describe("The address's company."),
        'address_1?': type('string').describe("The address's first line."),
        'address_2?': type('string').describe("The address's second line."),
        'city?': type('string').describe("The address's city."),
        'country_code?': type('string').describe("The address's country code."),
        'province?': type('string').describe(
          "The address's ISO 3166-2 province code. Must be lower-case.",
        ),
        'postal_code?': type('string').describe("The address's postal code."),
        'address_name?': type('string').describe("The address's name."),
        'is_default_shipping?': type('boolean').describe(
          'Whether the address is used by default for shipping during checkout.',
        ),
        'is_default_billing?': type('boolean').describe(
          'Whether the address is used by default for billing during checkout.',
        ),
        'metadata?': type({}).describe('Holds custom key-value pairs.'),
      }),
    )
    .output(StoreCustomerResponseSchema),
  getStoreCustomersMeAddressesAddressId: oc
    .route({
      method: 'GET',
      path: '/store/customers/me/addresses/{address_id}',
      tags: ['Customers'],
      summary: "Get Customer's Address",
      description:
        "Retrieve an address of the logged-in customer. You can expand the address's relations or select the fields that should be returned.",
    })
    .input(
      type({
        address_id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreCustomerAddressResponseSchema),
  postStoreCustomersMeAddressesAddressId: oc
    .route({
      method: 'POST',
      path: '/store/customers/me/addresses/{address_id}',
      tags: ['Customers'],
      summary: "Update Customer's Address",
      description: "Update the logged-in customer's address.",
    })
    .input(
      type({
        address_id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': type('string'),
        'first_name?': type('string').describe("The customer's first name."),
        'last_name?': type('string').describe("The customer's last name."),
        'phone?': type('string').describe("The customer's phone."),
        'company?': type('string').describe("The address's company."),
        'address_1?': type('string').describe("The address's first line."),
        'address_2?': type('string').describe("The address's second line."),
        'city?': type('string').describe("The address's city."),
        'country_code?': type('string').describe("The address's country code."),
        'province?': type('string').describe(
          "The address's ISO 3166-2 province code. Must be lower-case.",
        ),
        'postal_code?': type('string').describe("The address's postal code."),
        'address_name?': type('string').describe("The address's name."),
        'is_default_shipping?': type('boolean').describe(
          'Whether the address is used by default for shipping during checkout.',
        ),
        'is_default_billing?': type('boolean').describe(
          'Whether the address is used by default for billing during checkout.',
        ),
        'metadata?': type({}).describe('Holds custom key-value pairs.'),
      }),
    )
    .output(StoreCustomerResponseSchema),
  deleteStoreCustomersMeAddressesAddressId: oc
    .route({
      method: 'DELETE',
      path: '/store/customers/me/addresses/{address_id}',
      tags: ['Customers'],
      summary: "Remove Customer's Address",
      description: 'Remove an address of the logged-in customer.',
    })
    .input(
      type({
        address_id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields. This API route restricts the fields that can be selected. Learn how to override the retrievable fields in the [Retrieve Custom Links](https://docs.medusajs.com/learn/fundamentals/api-routes/retrieve-custom-links) documentation.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(
      type(
        type({
          id: type('string').describe("The address's ID."),
          object: type('string').describe('The name of the deleted object.'),
          deleted: type('boolean').describe('Whether the address was deleted.'),
        }).describe("The deletion's details."),
      )
        .and(
          type({
            'parent?': StoreCustomerSchema.describe(
              'The details of the customer the address belongs to.',
            ),
          }).describe("The deletion's details."),
        )
        .describe("The deletion's details."),
    ),
  getStoreGiftCardsIdOrCode: oc
    .route({
      method: 'GET',
      path: '/store/gift-cards/{idOrCode}',
      tags: ['Gift Cards'],
      summary: 'Get a Gift Card',
      description:
        "Retrieve a gift card by its ID or code. You can expand the gift card's relations or select the fields that should be returned.",
    })
    .input(
      type({
        idOrCode: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    ),
  getStoreLocales: oc
    .route({
      method: 'GET',
      path: '/store/locales',
      tags: ['Locales'],
      summary: 'List Locales',
      description:
        'Retrieve the list of supported locales. You can use this list to allow customers to select their preferred locale in your storefront.',
    })
    .input(type({ 'locale?': type('string') }))
    .output(StoreLocaleListResponseSchema),
  getStoreOrders: oc
    .route({
      method: 'GET',
      path: '/store/orders',
      tags: ['Orders'],
      summary: "List Logged-in Customer's Orders",
      description:
        'Retrieve the orders of the logged-in customer. The orders can be filtered by fields such as `id`. The orders can also be sorted or paginated.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by an order ID.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('An order ID.')).array(),
              )
              .describe('Filter by order IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe("The order's $and."),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe("The order's $or."),
        'status?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              "'canceled' | 'requires_action' | 'pending' | 'completed' | 'draft' | 'archived'",
            ).describe("The order's status."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type(
                    "'canceled' | 'requires_action' | 'pending' | 'completed' | 'draft' | 'archived'",
                  ).describe("The status's details."),
                ).array(),
              )
              .describe("The order's status."),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': type('string'),
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe(
            'The number of items skipped before retrieving the returned items.',
          ),
          count: type('number').describe('The total number of items.'),
        }).describe('The paginated list of orders.'),
      ).and(
        type({ orders: type(StoreOrderSchema).array().describe("The order's orders.") }).describe(
          'The paginated list of orders.',
        ),
      ),
    ),
  getStoreOrdersId: oc
    .route({
      method: 'GET',
      path: '/store/orders/{id}',
      tags: ['Orders'],
      summary: 'Get an Order',
      description:
        "Retrieve an order by its ID. You can expand the order's relations or select the fields that should be returned. This API route doesn't require customer authentication, so that guest customers can view their order confirmation page after placing an order. To restrict access to this API route, refer to the [Restrict Order Retrieval guide](https://docs.medusajs.com/resources/commerce-modules/order/secure-order-retrieval).",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreOrderResponseSchema),
  postStoreOrdersIdTransferAccept: oc
    .route({
      method: 'POST',
      path: '/store/orders/{id}/transfer/accept',
      tags: ['Orders'],
      summary: 'Accept Order Transfer',
      description:
        "Accept an order to be transfered to a customer's account, which was specified when the transfer request was created. The transfer is requested previously either by the customer using the [Request Order Transfer Store API route](https://docs.medusajs.com/api/store#orders_postordersidtransferrequest), or by the admin using the [Request Order Transfer Admin API route](https://docs.medusajs.com/api/admin#orders_postordersidtransferrequest).",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
        token: type('string').describe(
          "The order transfer's token issued when the transfer was requested.",
        ),
      }),
    )
    .output(StoreOrderResponseSchema),
  postStoreOrdersIdTransferCancel: oc
    .route({
      method: 'POST',
      path: '/store/orders/{id}/transfer/cancel',
      tags: ['Orders'],
      summary: 'Cancel Order Transfer',
      description:
        'Cancel an order transfer that the logged-in customer previously requested using the [Request Order Transfer](https://docs.medusajs.com/api/store#orders_postordersidtransferrequest) API route.',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreOrderResponseSchema),
  postStoreOrdersIdTransferDecline: oc
    .route({
      method: 'POST',
      path: '/store/orders/{id}/transfer/decline',
      tags: ['Orders'],
      summary: 'Decline Order Transfer',
      description:
        'Decline an order transfer previously requested, typically by the admin user using the [Request Order Transfer Admin API route](https://docs.medusajs.com/api/admin#orders_postordersidtransferrequest).',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
        token: type('string').describe(
          "The order transfer's token issued when the transfer was requested.",
        ),
      }),
    )
    .output(StoreOrderResponseSchema),
  postStoreOrdersIdTransferRequest: oc
    .route({
      method: 'POST',
      path: '/store/orders/{id}/transfer/request',
      tags: ['Orders'],
      summary: 'Request Order Transfer',
      description:
        "Request an order to be transfered to the logged-in customer's account. The transfer is confirmed using the [Accept Order Transfer](https://docs.medusajs.com/api/store#orders_postordersidtransferaccept) API route.",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
        'description?': type('string').describe(
          "The transfer's description, which can be shown to the other customer receiving the request.",
        ),
        'update_order_email?': type('boolean').describe(
          "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
        ),
      }),
    )
    .output(StoreOrderResponseSchema),
  postStorePaymentCollections: oc
    .route({
      method: 'POST',
      path: '/store/payment-collections',
      tags: ['Payment Collections'],
      summary: 'Create Payment Collection',
      description:
        "Create a payment collection for a cart. This is used during checkout, where the payment collection holds the cart's payment sessions.",
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
        cart_id: type('string').describe('The ID of the cart this payment collection is for.'),
      }),
    )
    .output(StorePaymentCollectionResponseSchema),
  postStorePaymentCollectionsIdPaymentSessions: oc
    .route({
      method: 'POST',
      path: '/store/payment-collections/{id}/payment-sessions',
      tags: ['Payment Collections'],
      summary: 'Initialize Payment Session of a Payment Collection',
      description:
        "Initialize and add a payment session to a payment collection. This is used during checkout, where you create a payment collection for the cart, then initialize a payment session for the payment provider that the customer chooses.\nIt's highly recommended to have an amount greater than `0` in the payment collection, as some payment providers, such as Stripe, require a non-zero amount to create a payment session. Otherwise, an error will be thrown on the payment provider's side.\nIn cases where you want to create a payment session for a payment collection with an amount of `0`, you can use the Manual System Payment Provider instead of third-party payment providers. The Manual System Payment Provider is built into Medusa and allows you to create payment sessions without interacting with an external payment provider.\nMake sure to configure the Manual System Payment Provider in your store's region. Learn more in the [Manage Region](https://docs.medusajs.com/user-guide/settings/regions#edit-region-details) Merchant Guide.\n",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
        provider_id: type('string').describe('The ID of the payment provider the customer chose.'),
        'data?': type({}).describe(
          'Any data necessary for the payment provider to process the payment.',
        ),
      }),
    )
    .output(StorePaymentCollectionResponseSchema),
  postStorePaymentCollectionsIdPaymentSessionsSessionId: oc
    .route({
      method: 'POST',
      path: '/store/payment-collections/{id}/payment-sessions/{session_id}',
      tags: ['Payment Collections'],
      summary: 'Update Payment Session',
      description:
        "Update a payment session's client data, such as payment details collected by the payment provider's checkout component. The data is merged into the session's `data.client`.",
    })
    .input(
      type({
        id: type('string'),
        session_id: type('string'),
        'locale?': type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        client_data: type({}).describe(
          "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
        ),
      }),
    )
    .output(StorePaymentCollectionResponseSchema),
  getStorePaymentProviders: oc
    .route({
      method: 'GET',
      path: '/store/payment-providers',
      tags: ['Payment Providers'],
      summary: 'List Payment Providers',
      description:
        'Retrieve a list of payment providers. You must provide the `region_id` query parameter to retrieve the payment providers enabled in that region.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        region_id: type('string').describe('Filter by a region ID.'),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': type('string'),
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe(
            'The number of items skipped before retrieving the returned items.',
          ),
          count: type('number').describe('The total number of items.'),
        }).describe('The list of payment providers.'),
      ).and(
        type({
          payment_providers: type(StorePaymentProviderSchema)
            .array()
            .describe('The list of payment providers.'),
        }).describe('The list of payment providers.'),
      ),
    ),
  getStoreProductCategories: oc
    .route({
      method: 'GET',
      path: '/store/product-categories',
      tags: ['Product Categories'],
      summary: 'List Product Categories',
      description:
        'Retrieve a list of product categories. The product categories can be filtered by fields such as `id`. The product categories can also be sorted or paginated.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'q?': type('string').describe("Search term to filter the product category's properties."),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product category's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product category ID.')).array(),
              )
              .describe('Filter by product category IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'description?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe(
              'Filter by a description. This only matches categories with the exact description. To search by a term or keyword, use the `q` query parameter instead.',
            ),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A description.')).array(),
              )
              .describe(
                'Filter by descriptions. This only matches categories that have one of the provided descriptions. To search by a term or keyword, use the `q` query parameter instead.',
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'handle?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a category's handle."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A handle.')).array(),
              )
              .describe('Filter by category handles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'parent_category_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('The ID of a category to retrieve its child categories.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product category's ID.")).array(),
              )
              .describe('The ID of categories to retrieve their child categories.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'include_ancestors_tree?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
          ),
        'include_descendants_tree?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the child of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
          ),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the category's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the category's update date."),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe("The product category's $or."),
        'name?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a product category name.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product category name.')).array(),
              )
              .describe('Filter by product category names.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': type('string'),
        'external_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product category's external id."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product category's external id.")).array(),
              )
              .describe('Filter by product category external ids.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(StoreProductCategoryListResponseSchema),
  getStoreProductCategoriesId: oc
    .route({
      method: 'GET',
      path: '/store/product-categories/{id}',
      tags: ['Product Categories'],
      summary: 'Get a Product Category',
      description:
        "Retrieve a product category by its ID. You can expand the product category's relations or select the fields that should be returned.",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'include_ancestors_tree?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Whether to retrieve the category's parent. If you enable this, add to the `fields` query parameter `parent_category` to set the parent of a category in this field. You can either pass `*parent_category` to retreieve the fields of all parent categories, or select specific fields to make the response size smaller. For example, `fields=parent_category.id,parent_category.name`.",
          ),
        'include_descendants_tree?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Whether to retrieve a list of child categories. If you enable this, add to the `fields` query parameter `category_children` to set the children of a category in this field. You can either pass `*category_children` to retreieve the fields of all child categories, or select specific fields to make the response size smaller. For example, `fields=category_children.id,category_children.name`.',
          ),
        'locale?': type('string'),
      }),
    )
    .output(StoreProductCategoryResponseSchema),
  getStoreProductOptions: oc
    .route({
      method: 'GET',
      path: '/store/product-options',
      tags: ['Product Options'],
      summary: 'List Product Options',
      description:
        'Retrieve a list of product options. The product options can be filtered by fields such as `id`. The product options can also be sorted or paginated.',
    })
    .input(
      type({
        'locale?': type('string'),
        'q?': type('string').describe(
          "A search term to filter the product option's searchable fields.",
        ),
        'title?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by the product option's title."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product option title.')).array(),
              )
              .describe('Filter by multiple product option titles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'is_exclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by whether the product option is exclusive to a product or global.'),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('Filter by an exact match.')).array(),
                )
                .describe('Filter by an exact match.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values in this array.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values not in this array.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ).array(),
                )
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that have overlapping values with this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that contain some of the values of this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe('Filter arrays that contain all values of this parameter.'),
              ).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by a product option's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('Filter by an exact match.')).array(),
                )
                .describe('Filter by an exact match.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values in this array.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values not in this array.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ).array(),
                )
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that have overlapping values with this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that contain some of the values of this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe('Filter arrays that contain all values of this parameter.'),
              ).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by a product option's update date."),
        'deleted_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('Filter by an exact match.')).array(),
                )
                .describe('Filter by an exact match.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values in this array.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values not in this array.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ).array(),
                )
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that have overlapping values with this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that contain some of the values of this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe('Filter arrays that contain all values of this parameter.'),
              ).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by a product option's deletion date."),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("The product option's with deleted."),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product option's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("The product option's ID.")).array(),
              )
              .describe('Filter by product option IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe('The number of items skipped before the returned items.'),
          count: type('number').describe('The total number of items.'),
          'estimate_count?': type('number').describe(
            'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
          ),
        }).describe('This list of product options.'),
      ).and(
        type({
          product_options: type(StoreProductOptionSchema)
            .array()
            .describe('The list of product options.'),
        }).describe('This list of product options.'),
      ),
    ),
  getStoreProductOptionsId: oc
    .route({
      method: 'GET',
      path: '/store/product-options/{id}',
      tags: ['Product Options'],
      summary: 'Get a Product Option',
      description:
        "Retrieve a product option by its ID. You can expand the product option's relations or select the fields that should be returned.",
    })
    .input(
      type({
        id: type('string'),
        'locale?': type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
      }),
    )
    .output(StoreProductOptionResponseSchema),
  getStoreProductTags: oc
    .route({
      method: 'GET',
      path: '/store/product-tags',
      tags: ['Product Tags'],
      summary: 'List Product Tags',
      description:
        'Retrieve a list of product tags. The product tags can be filtered by fields such as `id`. The product tags can also be sorted or paginated.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'q?': type('string').describe("Query to search product tag's searchable fields."),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product tag's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product tag's ID.")).array(),
              )
              .describe('Filter by product tag IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'value?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product tag's value."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product tag's value.")).array(),
              )
              .describe('Filter by product tag values.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the tag's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the tag's update date."),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': type('string'),
        'external_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product tag's external ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product tag's external ID.")).array(),
              )
              .describe('Filter by product tag external IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(StoreProductTagListResponseSchema),
  getStoreProductTagsId: oc
    .route({
      method: 'GET',
      path: '/store/product-tags/{id}',
      tags: ['Product Tags'],
      summary: 'Get a Product Tag',
      description:
        "Retrieve a product tag by its ID. You can expand the product tag's relations or select the fields that should be returned.",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreProductTagResponseSchema),
  getStoreProductTypes: oc
    .route({
      method: 'GET',
      path: '/store/product-types',
      tags: ['Product Types'],
      summary: 'List Product Types',
      description:
        'Retrieve a list of product types. The product types can be filtered by fields such as `id`. The product types can also be sorted or paginated.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'q?': type('string').describe("Query to search the product type's searchable fields."),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product type's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product type's ID.")).array(),
              )
              .describe('Filter by product type IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'value?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product type's value."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product type's value.")).array(),
              )
              .describe('Filter by product type values.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the type's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the type's update date."),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': type('string'),
        'external_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product type's external ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product type's external ID.")).array(),
              )
              .describe('Filter by product type external IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(StoreProductTypeListResponseSchema),
  getStoreProductTypesId: oc
    .route({
      method: 'GET',
      path: '/store/product-types/{id}',
      tags: ['Product Types'],
      summary: 'Get a Product Type',
      description:
        "Retrieve a product type by its ID. You can expand the product type's relations or select the fields that should be returned.",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreProductTypeResponseSchema),
  getStoreProductVariants: oc
    .route({
      method: 'GET',
      path: '/store/product-variants',
      tags: ['Product Variants'],
      summary: 'List Product Variants',
      description:
        'Retrieve a list of product variants. The product variants can be filtered by fields such as `id`. The product variants can also be sorted or paginated.',
    })
    .input(
      type({
        'locale?': type('string'),
        'sku?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product variant's sku."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("The product variant's sku.")).array(),
              )
              .describe('Filter by product variant skus.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'manage_inventory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by whether Medusa manages inventory for the product variant.'),
        'allow_backorder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by whether backorders are allowed for the product variant.'),
        'product_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a product ID to retrieve its variants.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("The product's ID.")).array(),
              )
              .describe('Filter by product IDs to retrieve their variants.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'q?': type('string').describe('Query to search variants by their searchable fields.'),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product variant's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("The product variant's ID.")).array(),
              )
              .describe('Filter by product variant IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'options?': type({
          'value?': type('string').describe("The option's value."),
          'option_id?': type('string').describe("The option's ID."),
        }).describe("Apply filters on the product variant's options."),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by exact value.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by exact value.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by not equal to the given value.'),
          '$in?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values included in the given array.'),
          '$nin?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values not included in the given array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by not equal to the given value.'),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe('Filter by values greater than the given value.'),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to the given value.',
          ),
          '$lt?': type('string').describe('Filter by values less than the given value.'),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to the given value.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find overlapping values.'),
          '$contains?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$contained?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value exists or not.'),
        }).describe("Filter by the product variant's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by exact value.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by exact value.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by not equal to the given value.'),
          '$in?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values included in the given array.'),
          '$nin?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values not included in the given array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by not equal to the given value.'),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe('Filter by values greater than the given value.'),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to the given value.',
          ),
          '$lt?': type('string').describe('Filter by values less than the given value.'),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to the given value.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find overlapping values.'),
          '$contains?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$contained?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value exists or not.'),
        }).describe("Filter by the product variant's last update date."),
        'deleted_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by exact value.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by exact value.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by not equal to the given value.'),
          '$in?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values included in the given array.'),
          '$nin?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter by values not included in the given array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by not equal to the given value.'),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe('Filter by values greater than the given value.'),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to the given value.',
          ),
          '$lt?': type('string').describe('Filter by values less than the given value.'),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to the given value.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find overlapping values.'),
          '$contains?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$contained?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Filter to apply on array properties to find contained values.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value exists or not.'),
        }).describe("Filter by the product variant's deletion date."),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe("The product variant's with deleted."),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned in the list.'),
          offset: type('number').describe('The number of items skipped before the retrieved list.'),
          count: type('number').describe('The total number of items available.'),
          'estimate_count?': type('number').describe(
            'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
          ),
        }).describe('The pagination details.'),
      ).and(
        type({
          variants: type(StoreProductVariantSchema)
            .array()
            .describe('The list of product variants.'),
        }).describe('The list of product variants.'),
      ),
    ),
  getStoreProducts: oc
    .route({
      method: 'GET',
      path: '/store/products',
      tags: ['Products'],
      summary: 'List Products',
      description:
        "Retrieve a list of products. The products can be filtered by fields such as `id`. The products can also be sorted or paginated.\n\nYou can retrieve the content of the products translated to a specific locale either by passing the `locale` query parameter or by setting the `x-medusa-locale` header to the desired locale code in BCP 47 format. If you don't pass a locale, and your store has a default locale, the default locale will be used.\n\nWith localization, the products' content like title and description will be in the specified locale if a translation is available,  and fallback to the original content otherwise. Learn more in the [Localization](#localization) section.\n",
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'q?': type('string').describe("Search term to filter the product's searchable properties."),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a product ID.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product ID.')).array(),
              )
              .describe('Filter by product IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'title?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a title.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A title.')).array(),
              )
              .describe('Filter by titles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'handle?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a product handle.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product handle.')).array(),
              )
              .describe('Filter by product handles.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'is_giftcard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the product is a gift card.'),
        'collection_id?': type('unknown').describe(
          "Filter by a collection's ID to retrieve the products in it.",
        ),
        'tag_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product tag's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product tag ID.')).array(),
              )
              .describe('Filter by product tag IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'type_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product type's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A product type ID.')).array(),
              )
              .describe('Filter by product type IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the product's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('An exact match.')).array(),
                )
                .describe('Filter by multiple exact matches.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value to match.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The value not to match.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by values not matching this parameter.'),
              type({
                '$and?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$or?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type({})).array(),
                  )
                  .describe(
                    "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                  ),
                '$eq?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by an exact match.'),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The value to match.')).array(),
                      )
                      .describe('Filter by multiple exact matches.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$ne?': type('string').describe('Filter by values not matching this parameter.'),
                '$in?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter by values in this array.'),
                '$nin?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to not match')).array(),
                  )
                  .describe('Filter by values not in this array.'),
                '$not?': type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type('string').describe('Filter by values not matching this parameter'),
                    type({}).describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                    type('unknown')
                      .pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(type('string').describe('The values to not match.')).array(),
                      )
                      .describe('Filter by values not matching the values of this parameter.'),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
                '$gt?': type('string').describe(
                  'Filter by values greater than this parameter. Useful for numbers and dates only.',
                ),
                '$gte?': type('string').describe(
                  'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$lt?': type('string').describe(
                  'Filter by values less than this parameter. Useful for numbers and dates only.',
                ),
                '$lte?': type('string').describe(
                  'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
                ),
                '$like?': type('string').describe(
                  'Apply a `like` filter. Useful for strings only.',
                ),
                '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
                '$ilike?': type('string').describe(
                  'Apply a case-insensitive `like` filter. Useful for strings only.',
                ),
                '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
                '$overlap?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The value to match.')).array(),
                  )
                  .describe('Filter arrays that have overlapping values with this parameter.'),
                '$contains?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain some of the values of this parameter.'),
                '$contained?': type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('The values to match.')).array(),
                  )
                  .describe('Filter arrays that contain all values of this parameter.'),
                '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Filter by whether a value for this parameter exists (not `null`).'),
              }).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('The values to not match.')).array(),
                )
                .describe('Filter by values not matching those in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('The values to match.')).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by the product's update date."),
        'region_id?': type('string').describe(
          "The ID of the region the products are being viewed from. This is required if you're retrieving product variant prices with taxes.",
        ),
        'province?': type('string').describe(
          'The lower-case ISO 3166-2 province code the products are being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
        ),
        'sales_channel_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('The ID of a sales channel to retrieve products in it.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A sales channel's ID.")).array(),
              )
              .describe('The IDs of sales channels to retrieve products in them.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'category_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('The ID of a product category to retrieve products in it.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A product category's ID.")).array(),
              )
              .describe('The ID of product categories to retrieve products in them.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'variants?': type(
          type({
            'sku?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("The variant's SKU."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe('A variant SKU.')).array(),
                  )
                  .describe("The variant's SKUs."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'manage_inventory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe("Filter by whether Medusa manages the variant's inventory."),
            'allow_backorder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Filter by whether backorders are allowed for the variant.'),
            'product_id?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's product ID."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's product ID.")).array(),
                  )
                  .describe("Filter by the variant's product IDs."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'q?': type('string').describe(
              "Search term to filter the variant's searchable properties.",
            ),
            'id?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's ID."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's ID.")).array(),
                  )
                  .describe("Filter by the variant's IDs."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'options?': type({
              'value?': type('string').describe("Filter by the option's value."),
              'option_id?': type('string').describe("Filter by the option's option ID."),
            }).describe("Filter by the variant's options."),
            'created_at?': type({
              '$and?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$or?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$eq?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by exact value.'),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by exact value.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$ne?': type('string').describe('Filter by not equal to the given value.'),
              '$in?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values included in the given array.'),
              '$nin?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not included in the given array.'),
              '$not?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by not equal to the given value.'),
                  type({}).describe(
                    'Filter by values not matching the conditions in this parameter.',
                  ),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by values not matching the conditions in this parameter.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$gt?': type('string').describe('Filter by values greater than the given value.'),
              '$gte?': type('string').describe(
                'Filter by values greater than or equal to the given value.',
              ),
              '$lt?': type('string').describe('Filter by values less than the given value.'),
              '$lte?': type('string').describe(
                'Filter by values less than or equal to the given value.',
              ),
              '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
              '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
              '$ilike?': type('string').describe(
                'Apply a case-insensitive `like` filter. Useful for strings only.',
              ),
              '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
              '$overlap?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find overlapping values.'),
              '$contains?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$contained?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Filter by whether a value exists or not.'),
            }).describe("The variant's created at."),
            'updated_at?': type({
              '$and?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$or?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$eq?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by exact value.'),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by exact value.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$ne?': type('string').describe('Filter by not equal to the given value.'),
              '$in?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values included in the given array.'),
              '$nin?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not included in the given array.'),
              '$not?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by not equal to the given value.'),
                  type({}).describe(
                    'Filter by values not matching the conditions in this parameter.',
                  ),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by values not matching the conditions in this parameter.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$gt?': type('string').describe('Filter by values greater than the given value.'),
              '$gte?': type('string').describe(
                'Filter by values greater than or equal to the given value.',
              ),
              '$lt?': type('string').describe('Filter by values less than the given value.'),
              '$lte?': type('string').describe(
                'Filter by values less than or equal to the given value.',
              ),
              '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
              '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
              '$ilike?': type('string').describe(
                'Apply a case-insensitive `like` filter. Useful for strings only.',
              ),
              '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
              '$overlap?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find overlapping values.'),
              '$contains?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$contained?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Filter by whether a value exists or not.'),
            }).describe("The variant's updated at."),
            'deleted_at?': type({
              '$and?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$or?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type({})).array(),
                )
                .describe(
                  "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
                ),
              '$eq?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by exact value.'),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by exact value.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$ne?': type('string').describe('Filter by not equal to the given value.'),
              '$in?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values included in the given array.'),
              '$nin?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter by values not included in the given array.'),
              '$not?': type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  type('string').describe('Filter by not equal to the given value.'),
                  type({}).describe(
                    'Filter by values not matching the conditions in this parameter.',
                  ),
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]')
                    .describe('Filter by values not matching the conditions in this parameter.'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
              '$gt?': type('string').describe('Filter by values greater than the given value.'),
              '$gte?': type('string').describe(
                'Filter by values greater than or equal to the given value.',
              ),
              '$lt?': type('string').describe('Filter by values less than the given value.'),
              '$lte?': type('string').describe(
                'Filter by values less than or equal to the given value.',
              ),
              '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
              '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
              '$ilike?': type('string').describe(
                'Apply a case-insensitive `like` filter. Useful for strings only.',
              ),
              '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
              '$overlap?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find overlapping values.'),
              '$contains?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$contained?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe('Filter to apply on array properties to find contained values.'),
              '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Filter by whether a value exists or not.'),
            }).describe("The variant's deleted at."),
            'limit?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('Limit the number of items returned in the list.'),
            'offset?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .describe('The number of items to skip when retrieving a list.'),
            'order?': type('string').describe(
              'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
            ),
            'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe("The variant's with deleted."),
            'fields?': type('string').describe(
              'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
            ),
            '$and?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type({})).array(),
              )
              .describe(
                "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
              ),
            '$or?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type({})).array(),
              )
              .describe(
                "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
              ),
          }).describe("The product's variants."),
        ).and(
          type({
            'sku?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's sku."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's sku.")).array(),
                  )
                  .describe("Filter by the variant's skus."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'ean?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's ean."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's ean.")).array(),
                  )
                  .describe("Filter by the variant's eans."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'upc?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's upc."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's upc.")).array(),
                  )
                  .describe("Filter by the variant's upcs."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
            'barcode?': type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string').describe("Filter by the variant's barcode."),
                type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type('string').describe("A variant's barcode.")).array(),
                  )
                  .describe("Filter by the variant's barcodes."),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          }).describe('Filter the products by their variants.'),
        ),
        'country_code?': type('string').describe("The product's country code."),
        'cart_id?': type('string').describe("The product's cart id."),
        'locale?': type('string'),
        'external_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a product's external ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('The external ID.')).array(),
              )
              .describe('Filter by external IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'option_value_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe(
              'Filter by a product option value ID to retrieve products that have variants with that option value.',
            ),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('The product option value ID.')).array(),
              )
              .describe(
                'Filter by product option value IDs to retrieve products that have variants with those option values.',
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'option_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe(
              'Filter by a product option ID to retrieve products that have variants with that option.',
            ),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('The product option ID.')).array(),
              )
              .describe(
                'Filter by product option IDs to retrieve products that have variants with those options.',
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(StoreProductListResponseSchema),
  getStoreProductsId: oc
    .route({
      method: 'GET',
      path: '/store/products/{id}',
      tags: ['Products'],
      summary: 'Get a Product',
      description:
        "Retrieve a product by its ID. You can expand the product's relations or select the fields that should be returned.\n\nYou can retrieve the content of the product translated to a specific locale either by passing the `locale` query parameter or by setting the `x-medusa-locale` header to the desired locale code in BCP 47 format. If you don't pass a locale, and your store has a default locale, the default locale will be used.\n\nWith localization, the product's content like title and description will be in the specified locale if a translation is available,  and fallback to the original content otherwise. Learn more in the [Localization](#localization) section.\n",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'region_id?': type('string').describe(
          "The ID of the region the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
        ),
        'country_code?': type('string').describe(
          "The country code the product is being viewed from. This is required if you're retrieving product variant prices with taxes.",
        ),
        'province?': type('string').describe(
          'The lower-case ISO 3166-2 province code the product is being viewed from. This is useful to narrow down the tax context when calculating product variant prices with taxes.',
        ),
        'cart_id?': type('string').describe(
          "The ID of the customer's cart. If set, the cart's region and shipping address's country code and province are used instead of the `region_id`, `country_code`, and `province` properties.",
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreProductResponseSchema),
  getStoreRegions: oc
    .route({
      method: 'GET',
      path: '/store/regions',
      tags: ['Regions'],
      summary: 'List Regions',
      description:
        'Retrieve a list of regions. The regions can be filtered by fields such as `id`. The regions can also be sorted or paginated.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'q?': type('string').describe("Search term to filter the region's searchable properties."),
        'id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe("Filter by a region's ID."),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A region's ID.")).array(),
              )
              .describe('Filter by region IDs.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'name?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe('Filter by a region name.'),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe("A region's name.")).array(),
              )
              .describe('Filter by region names.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'currency_code?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').describe(
              'Filter by a currency code to retrieve regions that use that code.',
            ),
            type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('A currency code.')).array(),
              )
              .describe(
                'Filter by currency codes to retrieve regions that use one of these codes.',
              ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': type('string'),
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe(
            'The number of items skipped before retrieving the returned items.',
          ),
          count: type('number').describe('The total number of items.'),
        }).describe('The paginated list of regions.'),
      ).and(
        type({
          regions: type(StoreRegionSchema).array().describe('The list of regions.'),
        }).describe('The paginated list of regions.'),
      ),
    ),
  getStoreRegionsId: oc
    .route({
      method: 'GET',
      path: '/store/regions/{id}',
      tags: ['Regions'],
      summary: 'Get a Region',
      description:
        "Retrieve a region by its ID. You can expand the region's relations or select the fields that should be returned.",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(type({ region: StoreRegionSchema }).describe("The region's details.")),
  getStoreReturnReasons: oc
    .route({
      method: 'GET',
      path: '/store/return-reasons',
      tags: ['Return Reasons'],
      summary: 'List Return Reasons',
      description:
        'Retrieve a list of return reasons. The return reasons can be sorted or paginated.',
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
        'locale?': type('string'),
      }),
    )
    .output(
      type(
        type({
          limit: type('number').describe('The maximum number of items returned.'),
          offset: type('number').describe(
            'The number of items skipped before retrieving the returned items.',
          ),
          count: type('number').describe('The total number of items.'),
        }).describe('The paginated list of return reasons.'),
      ).and(
        type({
          return_reasons: type(StoreReturnReasonSchema)
            .array()
            .describe('The list of return reasons.'),
        }).describe('The paginated list of return reasons.'),
      ),
    ),
  getStoreReturnReasonsId: oc
    .route({
      method: 'GET',
      path: '/store/return-reasons/{id}',
      tags: ['Return Reasons'],
      summary: 'Get a Return Reason',
      description:
        "Retrieve a return reason by its ID. You can expand the return reason's relations or select the fields that should be returned.",
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'locale?': type('string'),
      }),
    )
    .output(StoreReturnReasonResponseSchema),
  postStoreReturns: oc
    .route({
      method: 'POST',
      path: '/store/returns',
      tags: ['Returns'],
      summary: 'Create Return',
      description:
        "Create a return for an order's items. The admin receives the return and process it from their side. This API route doesn't require customer authentication, so that guest customers can request a return for their orders. To restrict access to this API route, refer to the [Restrict Return Creation guide](https://docs.medusajs.com/resources/commerce-modules/order/secure-return-creation).",
    })
    .input(
      type({
        'locale?': type('string'),
        order_id: type('string').describe('The ID of the order this return is created for.'),
        items: type(StoreCreateReturnItemSchema).array().describe("The return's items."),
        return_shipping: StoreCreateReturnShippingSchema,
        'note?': type('string').describe('A note with more details about the return.'),
        'receive_now?': type('boolean').describe('Whether to mark the return as received.'),
        'location_id?': type('string').describe(
          'The ID of the location that items are returned to.',
        ),
      }),
    )
    .output(StoreReturnResponseSchema),
  postStoreSearch: oc
    .route({
      method: 'POST',
      path: '/store/search',
      tags: ['Search'],
      summary: 'Search Indexes',
      description:
        "Search the indexes that your application exposes to the storefront. An index is only searchable through this route once it's allowed with the `configureStoreSearch` middleware, and a query for any other index is answered with a `404` error. Pass a single query, or a `queries` array to run a batch of queries in one round-trip to the search engine. For an index whose entity is `product`, Medusa also restricts the results to published products in the sales channels of the request's publishable API key.",
    })
    .input(type({ 'locale?': type('string') }))
    .output(
      type({
        results: type(
          type({
            hits: type(
              type({
                id: type('string').describe(
                  "The value of the index's primary key for this document. `query.search` uses\nit to hydrate the rest of the entity through `query.graph`.",
                ),
                'score?': type('number').describe(
                  "The hit's relevance score. It's only returned when the query enables `include_score`.",
                ),
                document: type({}).describe(
                  'The retrievable fields the search engine returned for this document.',
                ),
                'highlights?': type({}).describe(
                  "The highlighted fragments of the matched fields, keyed by each field's dotted path. They're only returned when the query enables `highlight`.",
                ),
              }).describe('A document matching the query.'),
            )
              .array()
              .describe(
                "The documents matching the query, ordered by the query's sort or by relevance.",
              ),
            'facets?': type({}).describe(
              'The computed facets, keyed by the field they were requested on.',
            ),
            metadata: SearchResultMetadataSchema,
            'provider_metadata?': type({}).describe(
              'Extra details the search provider returned, passed through as-is.',
            ),
          }).describe('The results of one of the posted queries.'),
        )
          .array()
          .describe('The results of the posted queries, in the order they were sent in.'),
      }).describe('The results of the search queries.'),
    ),
  getStoreShippingOptions: oc
    .route({
      method: 'GET',
      path: '/store/shipping-options',
      tags: ['Shipping Options'],
      summary: 'List Shipping Options for Cart',
      description:
        "Retrieve a list of shipping options for a cart. The cart's ID is set in the required `cart_id` query parameter.\n\nThe shipping options also be sorted or paginated.\n\nFor a shipping option whose `price_type` is `calculated`, the returned `amount` isn't reliable, as its price is computed on the fly by the fulfillment provider. To retrieve its price, use the [Calculate Shipping Option Price API route](https://docs.medusajs.com/api/store#shipping-options_postshippingoptionsidcalculate).\n",
    })
    .input(
      type({
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        cart_id: type('string').describe('The ID of the cart to retrieve its shipping options.'),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'is_return?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether the shipping option can be used for returns.'),
        'locale?': type('string'),
      }),
    )
    .output(StoreShippingOptionListResponseSchema),
  postStoreShippingOptionsIdCalculate: oc
    .route({
      method: 'POST',
      path: '/store/shipping-options/{id}/calculate',
      tags: ['Shipping Options'],
      summary: 'Calculate Shipping Option Price',
      description:
        "Calculate the price of a shipping option in a cart. Use this API route for shipping options whose `price_type` is `calculated`, as their price isn't stored but computed on the fly by the associated fulfillment provider against the cart.\n\nIf the fulfillment provider fails to calculate the price, this route returns an error.\n",
    })
    .input(
      type({
        id: type('string'),
        'locale?': type('string'),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        cart_id: type('string').describe('The ID of the cart the shipping option is used in.'),
        'data?': type({}).describe(
          "Custom data that's useful for the fulfillment provider to calculate the price.",
        ),
      }),
    )
    .output(StoreShippingOptionResponseSchema),
  getStoreStoreCreditAccounts: oc
    .route({
      method: 'GET',
      path: '/store/store-credit-accounts',
      tags: ['Store Credit Accounts'],
      summary: "List Customer's Store Credit Accounts",
      description:
        "Retrieve the logged-in customer's store credit accounts. The store credit accounts can be filtered by fields such as `id`. The store credit accounts can also be sorted or paginated.",
    })
    .input(
      type({
        'currency_code?': type('string').describe(
          "Filter by the store credit account's currency code.",
        ),
        'created_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('Filter by an exact match.')).array(),
                )
                .describe('Filter by an exact match.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values in this array.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values not in this array.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ).array(),
                )
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that have overlapping values with this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that contain some of the values of this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe('Filter arrays that contain all values of this parameter.'),
              ).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by a store credit account's creation date."),
        'updated_at?': type({
          '$and?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$or?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            )
            .describe(
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
            ),
          '$eq?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Filter by an exact match.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(type('string').describe('Filter by an exact match.')).array(),
                )
                .describe('Filter by an exact match.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
          '$in?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values in this array.')).array(),
            )
            .describe('Filter by values in this array.'),
          '$nin?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type('string').describe('Filter by values not in this array.')).array(),
            )
            .describe('Filter by values not in this array.'),
          '$not?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').describe(
                'Filter by values not matching the conditions in this parameter.',
              ),
              type({}).describe('Filter by values not matching the conditions in this parameter.'),
              type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').describe(
                      'Filter by values not matching the conditions in this parameter.',
                    ),
                  ).array(),
                )
                .describe('Filter by values not matching the conditions in this parameter.'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          '$gt?': type('string').describe(
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
          ),
          '$gte?': type('string').describe(
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$lt?': type('string').describe(
            'Filter by values less than this parameter. Useful for numbers and dates only.',
          ),
          '$lte?': type('string').describe(
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          ),
          '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
          '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
          '$ilike?': type('string').describe(
            'Apply a case-insensitive `like` filter. Useful for strings only.',
          ),
          '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
          '$overlap?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that have overlapping values with this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that have overlapping values with this parameter.'),
          '$contains?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe(
                  'Filter arrays that contain some of the values of this parameter.',
                ),
              ).array(),
            )
            .describe('Filter arrays that contain some of the values of this parameter.'),
          '$contained?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string').describe('Filter arrays that contain all values of this parameter.'),
              ).array(),
            )
            .describe('Filter arrays that contain all values of this parameter.'),
          '$exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by whether a value for this parameter exists (not `null`).'),
        }).describe("Filter by a store credit account's update date."),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Limit the number of items returned in the list.'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('The number of items to skip when retrieving a list.'),
        'order?': type('string').describe(
          'The field to sort the data by. By default, the sort order is ascending. To change the order to descending, prefix the field name with `-`.',
        ),
        'fields?': type('string').describe(
          'Comma-separated fields that should be included in the returned data. If a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. Without prefix it will replace the entire default fields.',
        ),
        '$and?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          ),
        '$or?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type({})).array(),
          )
          .describe(
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          ),
        'locale?': type('string'),
        'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether to include deleted records in the result.'),
      }),
    )
    .output(StoreStoreCreditAccountsResponseSchema),
  postStoreStoreCreditAccountsClaim: oc
    .route({
      method: 'POST',
      path: '/store/store-credit-accounts/claim',
      tags: ['Store Credit Accounts'],
      summary: 'Claim a Store Credit Account',
      description:
        'Claim a store credit account as the logged-in customer. The store credit account must not belong to another customer, and it must have amount available to claim. This is typically used to claim anonymous store credit accounts, such as those created for guest users or through gift cards.',
    })
    .input(
      type({
        'locale?': type('string'),
        code: type('string').describe("The store credit account's code."),
      }),
    )
    .output(StoreClaimStoreCreditAccountResponseSchema),
  getStoreStoreCreditAccountsId: oc
    .route({
      method: 'GET',
      path: '/store/store-credit-accounts/{id}',
      tags: ['Store Credit Accounts'],
      summary: "Get Customer's Store Credit Account",
      description:
        "Retrieve logged-in customer's store credit account by its ID. You can expand the store credit account's relations or select the fields that should be returned.",
    })
    .input(type({ id: type('string'), 'locale?': type('string') }))
    .output(StoreStoreCreditAccountResponseSchema),
}
