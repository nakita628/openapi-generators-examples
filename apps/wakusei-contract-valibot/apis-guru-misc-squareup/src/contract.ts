import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AcceptDisputeResponseSchema,
  AccumulateLoyaltyPointsResponseSchema,
  AddGroupToCustomerResponseSchema,
  AdditionalRecipientSchema,
  AddressSchema,
  AdjustLoyaltyPointsResponseSchema,
  BatchChangeInventoryRequestSchema,
  BatchChangeInventoryResponseSchema,
  BatchDeleteCatalogObjectsRequestSchema,
  BatchDeleteCatalogObjectsResponseSchema,
  BatchRetrieveCatalogObjectsRequestSchema,
  BatchRetrieveCatalogObjectsResponseSchema,
  BatchRetrieveInventoryChangesRequestSchema,
  BatchRetrieveInventoryChangesResponseSchema,
  BatchRetrieveInventoryCountsRequestSchema,
  BatchRetrieveInventoryCountsResponseSchema,
  BatchRetrieveOrdersRequestSchema,
  BatchRetrieveOrdersResponseSchema,
  BatchUpsertCatalogObjectsRequestSchema,
  BatchUpsertCatalogObjectsResponseSchema,
  BookingSchema,
  BreakTypeSchema,
  BulkCreateTeamMembersRequestSchema,
  BulkCreateTeamMembersResponseSchema,
  BulkUpdateTeamMembersRequestSchema,
  BulkUpdateTeamMembersResponseSchema,
  CalculateLoyaltyPointsResponseSchema,
  CalculateOrderRequestSchema,
  CalculateOrderResponseSchema,
  CancelBookingResponseSchema,
  CancelInvoiceResponseSchema,
  CancelPaymentByIdempotencyKeyRequestSchema,
  CancelPaymentByIdempotencyKeyResponseSchema,
  CancelPaymentResponseSchema,
  CancelSubscriptionResponseSchema,
  CancelTerminalCheckoutResponseSchema,
  CancelTerminalRefundResponseSchema,
  CaptureTransactionResponseSchema,
  CatalogInfoResponseSchema,
  ChargeRequestAdditionalRecipientSchema,
  ChargeResponseSchema,
  CompletePaymentResponseSchema,
  CreateBookingRequestSchema,
  CreateBookingResponseSchema,
  CreateBreakTypeRequestSchema,
  CreateBreakTypeResponseSchema,
  CreateCardRequestSchema,
  CreateCardResponseSchema,
  CreateCheckoutResponseSchema,
  CreateCustomerCardResponseSchema,
  CreateCustomerGroupRequestSchema,
  CreateCustomerGroupResponseSchema,
  CreateCustomerRequestSchema,
  CreateCustomerResponseSchema,
  CreateDeviceCodeRequestSchema,
  CreateDeviceCodeResponseSchema,
  CreateDisputeEvidenceTextResponseSchema,
  CreateGiftCardActivityRequestSchema,
  CreateGiftCardActivityResponseSchema,
  CreateGiftCardRequestSchema,
  CreateGiftCardResponseSchema,
  CreateInvoiceRequestSchema,
  CreateInvoiceResponseSchema,
  CreateLocationRequestSchema,
  CreateLocationResponseSchema,
  CreateLoyaltyAccountRequestSchema,
  CreateLoyaltyAccountResponseSchema,
  CreateLoyaltyRewardRequestSchema,
  CreateLoyaltyRewardResponseSchema,
  CreateMobileAuthorizationCodeRequestSchema,
  CreateMobileAuthorizationCodeResponseSchema,
  CreateOrderRequestSchema,
  CreateOrderResponseSchema,
  CreatePaymentRequestSchema,
  CreatePaymentResponseSchema,
  CreateRefundResponseSchema,
  CreateShiftRequestSchema,
  CreateShiftResponseSchema,
  CreateSubscriptionRequestSchema,
  CreateSubscriptionResponseSchema,
  CreateTeamMemberRequestSchema,
  CreateTeamMemberResponseSchema,
  CreateTerminalCheckoutRequestSchema,
  CreateTerminalCheckoutResponseSchema,
  CreateTerminalRefundRequestSchema,
  CreateTerminalRefundResponseSchema,
  CustomerGroupSchema,
  DeleteBreakTypeResponseSchema,
  DeleteCatalogObjectResponseSchema,
  DeleteCustomerCardResponseSchema,
  DeleteCustomerGroupResponseSchema,
  DeleteCustomerResponseSchema,
  DeleteDisputeEvidenceResponseSchema,
  DeleteInvoiceResponseSchema,
  DeleteLoyaltyRewardResponseSchema,
  DeleteShiftResponseSchema,
  DeleteSnippetResponseSchema,
  DisableCardResponseSchema,
  GetBankAccountByV1IdResponseSchema,
  GetBankAccountResponseSchema,
  GetBreakTypeResponseSchema,
  GetDeviceCodeResponseSchema,
  GetEmployeeWageResponseSchema,
  GetInvoiceResponseSchema,
  GetPaymentRefundResponseSchema,
  GetPaymentResponseSchema,
  GetShiftResponseSchema,
  GetTeamMemberWageResponseSchema,
  GetTerminalCheckoutResponseSchema,
  GetTerminalRefundResponseSchema,
  InvoiceSchema,
  LinkCustomerToGiftCardResponseSchema,
  ListBankAccountsResponseSchema,
  ListBreakTypesResponseSchema,
  ListCardsResponseSchema,
  ListCashDrawerShiftEventsResponseSchema,
  ListCashDrawerShiftsResponseSchema,
  ListCatalogResponseSchema,
  ListCustomerGroupsResponseSchema,
  ListCustomerSegmentsResponseSchema,
  ListCustomersResponseSchema,
  ListDeviceCodesResponseSchema,
  ListDisputeEvidenceResponseSchema,
  ListDisputesResponseSchema,
  ListEmployeeWagesResponseSchema,
  ListEmployeesResponseSchema,
  ListGiftCardActivitiesResponseSchema,
  ListGiftCardsResponseSchema,
  ListInvoicesResponseSchema,
  ListLocationsResponseSchema,
  ListLoyaltyProgramsResponseSchema,
  ListMerchantsResponseSchema,
  ListPaymentRefundsResponseSchema,
  ListPaymentsResponseSchema,
  ListRefundsResponseSchema,
  ListSitesResponseSchema,
  ListSubscriptionEventsResponseSchema,
  ListTeamMemberBookingProfilesResponseSchema,
  ListTeamMemberWagesResponseSchema,
  ListTransactionsResponseSchema,
  ListWorkweekConfigsResponseSchema,
  LocationSchema,
  LoyaltyEventAccumulatePointsSchema,
  LoyaltyEventAdjustPointsSchema,
  MoneySchema,
  ObtainTokenRequestSchema,
  ObtainTokenResponseSchema,
  OrderSchema,
  PayOrderResponseSchema,
  PaymentSchema,
  PublishInvoiceResponseSchema,
  RedeemLoyaltyRewardResponseSchema,
  RefundPaymentRequestSchema,
  RefundPaymentResponseSchema,
  RegisterDomainRequestSchema,
  RegisterDomainResponseSchema,
  RemoveGroupFromCustomerResponseSchema,
  RenewTokenResponseSchema,
  ResumeSubscriptionResponseSchema,
  RetrieveBookingResponseSchema,
  RetrieveBusinessBookingProfileResponseSchema,
  RetrieveCardResponseSchema,
  RetrieveCashDrawerShiftResponseSchema,
  RetrieveCatalogObjectResponseSchema,
  RetrieveCustomerGroupResponseSchema,
  RetrieveCustomerResponseSchema,
  RetrieveCustomerSegmentResponseSchema,
  RetrieveDisputeEvidenceResponseSchema,
  RetrieveDisputeResponseSchema,
  RetrieveEmployeeResponseSchema,
  RetrieveGiftCardFromGANRequestSchema,
  RetrieveGiftCardFromGANResponseSchema,
  RetrieveGiftCardFromNonceRequestSchema,
  RetrieveGiftCardFromNonceResponseSchema,
  RetrieveGiftCardResponseSchema,
  RetrieveInventoryAdjustmentResponseSchema,
  RetrieveInventoryChangesResponseSchema,
  RetrieveInventoryCountResponseSchema,
  RetrieveInventoryPhysicalCountResponseSchema,
  RetrieveInventoryTransferResponseSchema,
  RetrieveLocationResponseSchema,
  RetrieveLoyaltyAccountResponseSchema,
  RetrieveLoyaltyProgramResponseSchema,
  RetrieveLoyaltyRewardResponseSchema,
  RetrieveMerchantResponseSchema,
  RetrieveOrderResponseSchema,
  RetrieveSnippetResponseSchema,
  RetrieveSubscriptionResponseSchema,
  RetrieveTeamMemberBookingProfileResponseSchema,
  RetrieveTeamMemberResponseSchema,
  RetrieveTransactionResponseSchema,
  RetrieveWageSettingResponseSchema,
  RevokeTokenRequestSchema,
  RevokeTokenResponseSchema,
  SearchAvailabilityRequestSchema,
  SearchAvailabilityResponseSchema,
  SearchCatalogItemsRequestSchema,
  SearchCatalogItemsResponseSchema,
  SearchCatalogObjectsRequestSchema,
  SearchCatalogObjectsResponseSchema,
  SearchCustomersRequestSchema,
  SearchCustomersResponseSchema,
  SearchInvoicesRequestSchema,
  SearchInvoicesResponseSchema,
  SearchLoyaltyAccountsRequestSchema,
  SearchLoyaltyAccountsResponseSchema,
  SearchLoyaltyEventsRequestSchema,
  SearchLoyaltyEventsResponseSchema,
  SearchLoyaltyRewardsRequestSchema,
  SearchLoyaltyRewardsResponseSchema,
  SearchOrdersRequestSchema,
  SearchOrdersResponseSchema,
  SearchShiftsRequestSchema,
  SearchShiftsResponseSchema,
  SearchSubscriptionsRequestSchema,
  SearchSubscriptionsResponseSchema,
  SearchTeamMembersRequestSchema,
  SearchTeamMembersResponseSchema,
  SearchTerminalCheckoutsRequestSchema,
  SearchTerminalCheckoutsResponseSchema,
  SearchTerminalRefundsRequestSchema,
  SearchTerminalRefundsResponseSchema,
  ShiftSchema,
  SnippetSchema,
  SubmitEvidenceResponseSchema,
  SubscriptionSchema,
  TeamMemberSchema,
  UnlinkCustomerFromGiftCardResponseSchema,
  UpdateBookingResponseSchema,
  UpdateBreakTypeResponseSchema,
  UpdateCustomerGroupResponseSchema,
  UpdateCustomerResponseSchema,
  UpdateInvoiceResponseSchema,
  UpdateItemModifierListsRequestSchema,
  UpdateItemModifierListsResponseSchema,
  UpdateItemTaxesRequestSchema,
  UpdateItemTaxesResponseSchema,
  UpdateLocationResponseSchema,
  UpdateOrderResponseSchema,
  UpdatePaymentResponseSchema,
  UpdateShiftResponseSchema,
  UpdateSubscriptionResponseSchema,
  UpdateTeamMemberResponseSchema,
  UpdateWageSettingResponseSchema,
  UpdateWorkweekConfigResponseSchema,
  UpsertCatalogObjectRequestSchema,
  UpsertCatalogObjectResponseSchema,
  UpsertSnippetResponseSchema,
  V1EmployeeRoleSchema,
  V1EmployeeSchema,
  V1MoneySchema,
  V1OrderSchema,
  V1PaymentSchema,
  V1RefundSchema,
  V1SettlementSchema,
  VoidTransactionResponseSchema,
  WageSettingSchema,
  WorkweekConfigSchema,
} from './components'

export const contract = {
  postMobileAuthorizationCode: oc
    .route({
      method: 'POST',
      path: '/mobile/authorization-code',
      tags: ['MobileAuthorization'],
      summary: 'CreateMobileAuthorizationCode',
      description:
        'Generates code to authorize a mobile application to connect to a Square card reader\n\nAuthorization codes are one-time-use and expire __60 minutes__ after being issued.\n\n__Important:__ The `Authorization` header you provide to this endpoint must have the following format:\n\n```\nAuthorization: Bearer ACCESS_TOKEN\n```\n\nReplace `ACCESS_TOKEN` with a\n[valid production authorization credential](https://developer.squareup.com/docs/build-basics/access-tokens).',
      successDescription: 'Success',
    })
    .input(CreateMobileAuthorizationCodeRequestSchema)
    .output(CreateMobileAuthorizationCodeResponseSchema),
  postOauth2ClientsClientIdAccessTokenRenew: oc
    .route({
      method: 'POST',
      path: '/oauth2/clients/{client_id}/access-token/renew',
      tags: ['OAuth'],
      summary: 'RenewToken',
      description:
        "`RenewToken` is deprecated. For information about refreshing OAuth access tokens, see\n[Migrate from Renew to Refresh OAuth Tokens](https://developer.squareup.com/docs/oauth-api/migrate-to-refresh-tokens).\n\n\nRenews an OAuth access token before it expires.\n\nOAuth access tokens besides your application's personal access token expire after __30 days__.\nYou can also renew expired tokens within __15 days__ of their expiration.\nYou cannot renew an access token that has been expired for more than 15 days.\nInstead, the associated user must re-complete the OAuth flow from the beginning.\n\n__Important:__ The `Authorization` header for this endpoint must have the\nfollowing format:\n\n```\nAuthorization: Client APPLICATION_SECRET\n```\n\nReplace `APPLICATION_SECRET` with the application secret on the Credentials\npage in the [developer dashboard](https://developer.squareup.com/apps).",
      successDescription: 'Success',
    })
    .input(
      v.object({
        client_id: v.string(),
        access_token: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(1024)),
            v.description('The token you want to renew.'),
          ),
        ),
      }),
    )
    .output(RenewTokenResponseSchema),
  postOauth2Revoke: oc
    .route({
      method: 'POST',
      path: '/oauth2/revoke',
      tags: ['OAuth'],
      summary: 'RevokeToken',
      description:
        'Revokes an access token generated with the OAuth flow.\n\nIf an account has more than one OAuth access token for your application, this\nendpoint revokes all of them, regardless of which token you specify. When an\nOAuth access token is revoked, all of the active subscriptions associated\nwith that OAuth token are canceled immediately.\n\n__Important:__ The `Authorization` header for this endpoint must have the\nfollowing format:\n\n```\nAuthorization: Client APPLICATION_SECRET\n```\n\nReplace `APPLICATION_SECRET` with the application secret on the OAuth\npage in the [developer dashboard](https://developer.squareup.com/apps).',
      successDescription: 'Success',
    })
    .input(RevokeTokenRequestSchema)
    .output(RevokeTokenResponseSchema),
  postOauth2Token: oc
    .route({
      method: 'POST',
      path: '/oauth2/token',
      tags: ['OAuth'],
      summary: 'ObtainToken',
      description:
        'Returns an OAuth access token.\n\nThe endpoint supports distinct methods of obtaining OAuth access tokens.\nApplications specify a method by adding the `grant_type` parameter\nin the request and also provide relevant information.\n\n__Note:__ Regardless of the method application specified,\nthe endpoint always returns two items; an OAuth access token and\na refresh token in the response.\n\n__OAuth tokens should only live on secure servers. Application clients\nshould never interact directly with OAuth tokens__.',
      successDescription: 'Success',
    })
    .input(ObtainTokenRequestSchema)
    .output(ObtainTokenResponseSchema),
  getV1MeEmployees: oc
    .route({
      method: 'GET',
      path: '/v1/me/employees',
      tags: ['V1Employees'],
      summary: 'ListEmployees',
      description: "Provides summary information for all of a business's employees.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        order: v.optional(v.string()),
        begin_updated_at: v.optional(v.string()),
        end_updated_at: v.optional(v.string()),
        begin_created_at: v.optional(v.string()),
        end_created_at: v.optional(v.string()),
        status: v.optional(v.string()),
        external_id: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        batch_token: v.optional(v.string()),
      }),
    )
    .output(v.array(V1EmployeeSchema)),
  postV1MeEmployees: oc
    .route({
      method: 'POST',
      path: '/v1/me/employees',
      tags: ['V1Employees'],
      summary: 'CreateEmployee',
      description:
        " Use the CreateEmployee endpoint to add an employee to a Square\naccount. Employees created with the Connect API have an initial status\nof `INACTIVE`. Inactive employees cannot sign in to Square Point of Sale\nuntil they are activated from the Square Dashboard. Employee status\ncannot be changed with the Connect API.\n\nEmployee entities cannot be deleted. To disable employee profiles,\nset the employee's status to <code>INACTIVE</code>",
      successDescription: 'Success',
    })
    .input(V1EmployeeSchema)
    .output(V1EmployeeSchema),
  getV1MeEmployeesEmployeeId: oc
    .route({
      method: 'GET',
      path: '/v1/me/employees/{employee_id}',
      tags: ['V1Employees'],
      summary: 'RetrieveEmployee',
      description: 'Provides the details for a single employee.',
      successDescription: 'Success',
    })
    .input(v.object({ employee_id: v.string() }))
    .output(V1EmployeeSchema),
  putV1MeEmployeesEmployeeId: oc
    .route({
      method: 'PUT',
      path: '/v1/me/employees/{employee_id}',
      tags: ['V1Employees'],
      summary: 'UpdateEmployee',
      successDescription: 'Success',
    })
    .input(
      v.object({
        employee_id: v.string(),
        authorized_location_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The IDs of the locations the employee is allowed to clock in at.'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.description('The time when the employee entity was created, in ISO 8601 format.'),
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.description("The employee's email address."))),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An ID the merchant can set to associate the employee with an entity in another system.',
            ),
          ),
        ),
        first_name: v.pipe(v.string(), v.description("The employee's first name.")),
        id: v.optional(v.pipe(v.string(), v.description("The employee's unique ID."))),
        last_name: v.pipe(v.string(), v.description("The employee's last name.")),
        role_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The ids of the employee's associated roles. Currently, you can specify only one or zero roles per employee.",
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Whether the employee is ACTIVE or INACTIVE. Inactive employees cannot sign in to Square Register.Merchants update this field from the Square Dashboard.',
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time when the employee entity was most recently updated, in ISO 8601 format.',
            ),
          ),
        ),
      }),
    )
    .output(V1EmployeeSchema),
  getV1MeRoles: oc
    .route({
      method: 'GET',
      path: '/v1/me/roles',
      tags: ['V1Employees'],
      summary: 'ListEmployeeRoles',
      description: "Provides summary information for all of a business's employee roles.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        order: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        batch_token: v.optional(v.string()),
      }),
    )
    .output(v.array(V1EmployeeRoleSchema)),
  postV1MeRoles: oc
    .route({
      method: 'POST',
      path: '/v1/me/roles',
      tags: ['V1Employees'],
      summary: 'CreateEmployeeRole',
      description:
        'Creates an employee role you can then assign to employees.\n\nSquare accounts can include any number of roles that can be assigned to\nemployees. These roles define the actions and permissions granted to an\nemployee with that role. For example, an employee with a "Shift Manager"\nrole might be able to issue refunds in Square Point of Sale, whereas an\nemployee with a "Clerk" role might not.\n\nRoles are assigned with the [V1UpdateEmployee](https://developer.squareup.com/reference/square_2021-08-18/v1-employees-api/update-employee-role)\nendpoint. An employee can have only one role at a time.\n\nIf an employee has no role, they have none of the permissions associated\nwith roles. All employees can accept payments with Square Point of Sale.',
      successDescription: 'Success',
    })
    .input(V1EmployeeRoleSchema)
    .output(V1EmployeeRoleSchema),
  getV1MeRolesRoleId: oc
    .route({
      method: 'GET',
      path: '/v1/me/roles/{role_id}',
      tags: ['V1Employees'],
      summary: 'RetrieveEmployeeRole',
      description: 'Provides the details for a single employee role.',
      successDescription: 'Success',
    })
    .input(v.object({ role_id: v.string() }))
    .output(V1EmployeeRoleSchema),
  putV1MeRolesRoleId: oc
    .route({
      method: 'PUT',
      path: '/v1/me/roles/{role_id}',
      tags: ['V1Employees'],
      summary: 'UpdateEmployeeRole',
      description: 'Modifies the details of an employee role.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        role_id: v.string(),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time when the employee entity was created, in ISO 8601 format. Is set by Square when the Role is created.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(v.string(), v.description("The role's unique ID, Can only be set by Square.")),
        ),
        is_owner: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, employees with this role have all permissions, regardless of the values indicated in permissions.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description("The role's merchant-defined name.")),
        permissions: v.pipe(v.array(v.string()), v.description("The role's permissions.")),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time when the employee entity was most recently updated, in ISO 8601 format. Is set by Square when the Role updated.',
            ),
          ),
        ),
      }),
    )
    .output(V1EmployeeRoleSchema),
  getV1LocationIdOrders: oc
    .route({
      method: 'GET',
      path: '/v1/{location_id}/orders',
      tags: ['V1Transactions'],
      summary: 'ListOrders',
      description: "Provides summary information for a merchant's online store orders.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        order: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        batch_token: v.optional(v.string()),
      }),
    )
    .output(v.array(V1OrderSchema)),
  getV1LocationIdOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/{location_id}/orders/{order_id}',
      tags: ['V1Transactions'],
      summary: 'RetrieveOrder',
      description:
        "Provides comprehensive information for a single online store order, including the order's history.",
      successDescription: 'Success',
    })
    .input(v.object({ location_id: v.string(), order_id: v.string() }))
    .output(V1OrderSchema),
  putV1LocationIdOrdersOrderId: oc
    .route({
      method: 'PUT',
      path: '/v1/{location_id}/orders/{order_id}',
      tags: ['V1Transactions'],
      summary: 'UpdateOrder',
      description:
        'Updates the details of an online store order. Every update you perform on an order corresponds to one of three actions:',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        order_id: v.string(),
        action: v.pipe(
          v.string(),
          v.description('The action to perform on the order (COMPLETE, CANCEL, or REFUND).'),
        ),
        canceled_note: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A merchant-specified note about the canceling of the order. Only valid if action is CANCEL.',
            ),
          ),
        ),
        completed_note: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A merchant-specified note about the completion of the order. Only valid if action is COMPLETE.',
            ),
          ),
        ),
        refunded_note: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A merchant-specified note about the refunding of the order. Only valid if action is REFUND.',
            ),
          ),
        ),
        shipped_tracking_number: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The tracking number of the shipment associated with the order. Only valid if action is COMPLETE.',
            ),
          ),
        ),
      }),
    )
    .output(V1OrderSchema),
  getV1LocationIdPayments: oc
    .route({
      method: 'GET',
      path: '/v1/{location_id}/payments',
      tags: ['V1Transactions'],
      summary: 'ListPayments',
      description:
        'Provides summary information for all payments taken for a given\nSquare account during a date range. Date ranges cannot exceed 1 year in\nlength. See Date ranges for details of inclusive and exclusive dates.\n\n*Note**: Details for payments processed with Square Point of Sale while\nin offline mode may not be transmitted to Square for up to 72 hours.\nOffline payments have a `created_at` value that reflects the time the\npayment was originally processed, not the time it was subsequently\ntransmitted to Square. Consequently, the ListPayments endpoint might\nlist an offline payment chronologically between online payments that\nwere seen in a previous request.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        order: v.optional(v.string()),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        batch_token: v.optional(v.string()),
        include_partial: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(V1PaymentSchema)),
  getV1LocationIdPaymentsPaymentId: oc
    .route({
      method: 'GET',
      path: '/v1/{location_id}/payments/{payment_id}',
      tags: ['V1Transactions'],
      summary: 'RetrievePayment',
      description: 'Provides comprehensive information for a single payment.',
      successDescription: 'Success',
    })
    .input(v.object({ location_id: v.string(), payment_id: v.string() }))
    .output(V1PaymentSchema),
  getV1LocationIdRefunds: oc
    .route({
      method: 'GET',
      path: '/v1/{location_id}/refunds',
      tags: ['V1Transactions'],
      summary: 'ListRefunds',
      description:
        "Provides the details for all refunds initiated by a merchant or any of the merchant's mobile staff during a date range. Date ranges cannot exceed one year in length.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        order: v.optional(v.string()),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        batch_token: v.optional(v.string()),
      }),
    )
    .output(v.array(V1RefundSchema)),
  postV1LocationIdRefunds: oc
    .route({
      method: 'POST',
      path: '/v1/{location_id}/refunds',
      tags: ['V1Transactions'],
      summary: 'CreateRefund',
      description:
        'Issues a refund for a previously processed payment. You must issue\na refund within 60 days of the associated payment.\n\nYou cannot issue a partial refund for a split tender payment. You must\ninstead issue a full or partial refund for a particular tender, by\nproviding the applicable tender id to the V1CreateRefund endpoint.\nIssuing a full refund for a split tender payment refunds all tenders\nassociated with the payment.\n\nIssuing a refund for a card payment is not reversible. For development\npurposes, you can create fake cash payments in Square Point of Sale and\nrefund them.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        payment_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the payment to refund. If you are creating a `PARTIAL`\nrefund for a split tender payment, instead provide the id of the\nparticular tender you want to refund.',
          ),
        ),
        reason: v.pipe(v.string(), v.description('The reason for the refund.')),
        refunded_money: v.optional(V1MoneySchema),
        request_idempotence_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional key to ensure idempotence if you issue the same PARTIAL refund request more than once.',
            ),
          ),
        ),
        type: v.pipe(v.string(), v.description('The type of refund (FULL or PARTIAL).')),
      }),
    )
    .output(V1RefundSchema),
  getV1LocationIdSettlements: oc
    .route({
      method: 'GET',
      path: '/v1/{location_id}/settlements',
      tags: ['V1Transactions'],
      summary: 'ListSettlements',
      description:
        'Provides summary information for all deposits and withdrawals\ninitiated by Square to a linked bank account during a date range. Date\nranges cannot exceed one year in length.\n\n*Note**: the ListSettlements endpoint does not provide entry\ninformation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        order: v.optional(v.string()),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(v.string()),
        batch_token: v.optional(v.string()),
      }),
    )
    .output(v.array(V1SettlementSchema)),
  getV1LocationIdSettlementsSettlementId: oc
    .route({
      method: 'GET',
      path: '/v1/{location_id}/settlements/{settlement_id}',
      tags: ['V1Transactions'],
      summary: 'RetrieveSettlement',
      description:
        'Provides comprehensive information for a single settlement.\n\nThe returned `Settlement` objects include an `entries` field that lists\nthe transactions that contribute to the settlement total. Most\nsettlement entries correspond to a payment payout, but settlement\nentries are also generated for less common events, like refunds, manual\nadjustments, or chargeback holds.\n\nSquare initiates its regular deposits as indicated in the\n[Deposit Options with Square](https://squareup.com/help/us/en/article/3807)\nhelp article. Details for a regular deposit are usually not available\nfrom Connect API endpoints before 10 p.m. PST the same day.\n\nSquare does not know when an initiated settlement **completes**, only\nwhether it has failed. A completed settlement is typically reflected in\na bank account within 3 business days, but in exceptional cases it may\ntake longer.',
      successDescription: 'Success',
    })
    .input(v.object({ location_id: v.string(), settlement_id: v.string() }))
    .output(V1SettlementSchema),
  postV2ApplePayDomains: oc
    .route({
      method: 'POST',
      path: '/v2/apple-pay/domains',
      tags: ['ApplePay'],
      summary: 'RegisterDomain',
      description:
        'Activates a domain for use with Apple Pay on the Web and Square. A validation\nis performed on this domain by Apple to ensure that it is properly set up as\nan Apple Pay enabled domain.\n\nThis endpoint provides an easy way for platform developers to bulk activate\nApple Pay on the Web with Square for merchants using their platform.\n\nTo learn more about Web Apple Pay, see\n[Add the Apple Pay on the Web Button](https://developer.squareup.com/docs/payment-form/add-digital-wallets/apple-pay).',
      successDescription: 'Success',
    })
    .input(RegisterDomainRequestSchema)
    .output(RegisterDomainResponseSchema),
  getV2BankAccounts: oc
    .route({
      method: 'GET',
      path: '/v2/bank-accounts',
      tags: ['BankAccounts'],
      summary: 'ListBankAccounts',
      description:
        'Returns a list of [BankAccount](https://developer.squareup.com/reference/square_2021-08-18/objects/BankAccount) objects linked to a Square account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        location_id: v.optional(v.string()),
      }),
    )
    .output(ListBankAccountsResponseSchema),
  getV2BankAccountsByV1IdV1BankAccountId: oc
    .route({
      method: 'GET',
      path: '/v2/bank-accounts/by-v1-id/{v1_bank_account_id}',
      tags: ['BankAccounts'],
      summary: 'GetBankAccountByV1Id',
      description:
        'Returns details of a [BankAccount](https://developer.squareup.com/reference/square_2021-08-18/objects/BankAccount) identified by V1 bank account ID.',
      successDescription: 'Success',
    })
    .input(v.object({ v1_bank_account_id: v.string() }))
    .output(GetBankAccountByV1IdResponseSchema),
  getV2BankAccountsBankAccountId: oc
    .route({
      method: 'GET',
      path: '/v2/bank-accounts/{bank_account_id}',
      tags: ['BankAccounts'],
      summary: 'GetBankAccount',
      description:
        'Returns details of a [BankAccount](https://developer.squareup.com/reference/square_2021-08-18/objects/BankAccount)\nlinked to a Square account.',
      successDescription: 'Success',
    })
    .input(v.object({ bank_account_id: v.string() }))
    .output(GetBankAccountResponseSchema),
  postV2Bookings: oc
    .route({
      method: 'POST',
      path: '/v2/bookings',
      tags: ['Bookings'],
      summary: 'CreateBooking',
      description: 'Creates a booking.',
      successDescription: 'Success',
    })
    .input(CreateBookingRequestSchema)
    .output(CreateBookingResponseSchema),
  postV2BookingsAvailabilitySearch: oc
    .route({
      method: 'POST',
      path: '/v2/bookings/availability/search',
      tags: ['Bookings'],
      summary: 'SearchAvailability',
      description: 'Searches for availabilities for booking.',
      successDescription: 'Success',
    })
    .input(SearchAvailabilityRequestSchema)
    .output(SearchAvailabilityResponseSchema),
  getV2BookingsBusinessBookingProfile: oc
    .route({
      method: 'GET',
      path: '/v2/bookings/business-booking-profile',
      tags: ['Bookings'],
      summary: 'RetrieveBusinessBookingProfile',
      description: "Retrieves a seller's booking profile.",
      successDescription: 'Success',
    })
    .output(RetrieveBusinessBookingProfileResponseSchema),
  getV2BookingsTeamMemberBookingProfiles: oc
    .route({
      method: 'GET',
      path: '/v2/bookings/team-member-booking-profiles',
      tags: ['Bookings'],
      summary: 'ListTeamMemberBookingProfiles',
      description: 'Lists booking profiles for team members.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        bookable_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        location_id: v.optional(v.string()),
      }),
    )
    .output(ListTeamMemberBookingProfilesResponseSchema),
  getV2BookingsTeamMemberBookingProfilesTeamMemberId: oc
    .route({
      method: 'GET',
      path: '/v2/bookings/team-member-booking-profiles/{team_member_id}',
      tags: ['Bookings'],
      summary: 'RetrieveTeamMemberBookingProfile',
      description: "Retrieves a team member's booking profile.",
      successDescription: 'Success',
    })
    .input(v.object({ team_member_id: v.string() }))
    .output(RetrieveTeamMemberBookingProfileResponseSchema),
  getV2BookingsBookingId: oc
    .route({
      method: 'GET',
      path: '/v2/bookings/{booking_id}',
      tags: ['Bookings'],
      summary: 'RetrieveBooking',
      description: 'Retrieves a booking.',
      successDescription: 'Success',
    })
    .input(v.object({ booking_id: v.string() }))
    .output(RetrieveBookingResponseSchema),
  putV2BookingsBookingId: oc
    .route({
      method: 'PUT',
      path: '/v2/bookings/{booking_id}',
      tags: ['Bookings'],
      summary: 'UpdateBooking',
      description: 'Updates a booking.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        booking_id: v.string(),
        booking: BookingSchema,
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A unique key to make this request an idempotent operation.'),
          ),
        ),
      }),
    )
    .output(UpdateBookingResponseSchema),
  postV2BookingsBookingIdCancel: oc
    .route({
      method: 'POST',
      path: '/v2/bookings/{booking_id}/cancel',
      tags: ['Bookings'],
      summary: 'CancelBooking',
      description: 'Cancels an existing booking.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        booking_id: v.string(),
        booking_version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The revision number for the booking used for optimistic concurrency.'),
          ),
        ),
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A unique key to make this request an idempotent operation.'),
          ),
        ),
      }),
    )
    .output(CancelBookingResponseSchema),
  getV2Cards: oc
    .route({
      method: 'GET',
      path: '/v2/cards',
      tags: ['Cards'],
      summary: 'ListCards',
      description:
        'Retrieves a list of cards owned by the account making the request.\nA max of 25 cards will be returned.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        customer_id: v.optional(v.string()),
        include_disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        reference_id: v.optional(v.string()),
        sort_order: v.optional(v.string()),
      }),
    )
    .output(ListCardsResponseSchema),
  postV2Cards: oc
    .route({
      method: 'POST',
      path: '/v2/cards',
      tags: ['Cards'],
      summary: 'CreateCard',
      description: 'Adds a card on file to an existing merchant.',
      successDescription: 'Success',
    })
    .input(CreateCardRequestSchema)
    .output(CreateCardResponseSchema),
  getV2CardsCardId: oc
    .route({
      method: 'GET',
      path: '/v2/cards/{card_id}',
      tags: ['Cards'],
      summary: 'RetrieveCard',
      description: 'Retrieves details for a specific Card.',
      successDescription: 'Success',
    })
    .input(v.object({ card_id: v.string() }))
    .output(RetrieveCardResponseSchema),
  postV2CardsCardIdDisable: oc
    .route({
      method: 'POST',
      path: '/v2/cards/{card_id}/disable',
      tags: ['Cards'],
      summary: 'DisableCard',
      description:
        'Disables the card, preventing any further updates or charges.\nDisabling an already disabled card is allowed but has no effect.',
      successDescription: 'Success',
    })
    .input(v.object({ card_id: v.string() }))
    .output(DisableCardResponseSchema),
  getV2CashDrawersShifts: oc
    .route({
      method: 'GET',
      path: '/v2/cash-drawers/shifts',
      tags: ['CashDrawers'],
      summary: 'ListCashDrawerShifts',
      description:
        'Provides the details for all of the cash drawer shifts for a location\nin a date range.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        sort_order: v.optional(v.string()),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListCashDrawerShiftsResponseSchema),
  getV2CashDrawersShiftsShiftId: oc
    .route({
      method: 'GET',
      path: '/v2/cash-drawers/shifts/{shift_id}',
      tags: ['CashDrawers'],
      summary: 'RetrieveCashDrawerShift',
      description:
        'Provides the summary details for a single cash drawer shift. See\n[ListCashDrawerShiftEvents](https://developer.squareup.com/reference/square_2021-08-18/cash-drawers-api/list-cash-drawer-shift-events) for a list of cash drawer shift events.',
      successDescription: 'Success',
    })
    .input(v.object({ shift_id: v.string(), location_id: v.string() }))
    .output(RetrieveCashDrawerShiftResponseSchema),
  getV2CashDrawersShiftsShiftIdEvents: oc
    .route({
      method: 'GET',
      path: '/v2/cash-drawers/shifts/{shift_id}/events',
      tags: ['CashDrawers'],
      summary: 'ListCashDrawerShiftEvents',
      description: 'Provides a paginated list of events for a single cash drawer shift.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        shift_id: v.string(),
        location_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListCashDrawerShiftEventsResponseSchema),
  postV2CatalogBatchDelete: oc
    .route({
      method: 'POST',
      path: '/v2/catalog/batch-delete',
      tags: ['Catalog'],
      summary: 'BatchDeleteCatalogObjects',
      description:
        'Deletes a set of [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)s based on the\nprovided list of target IDs and returns a set of successfully deleted IDs in\nthe response. Deletion is a cascading event such that all children of the\ntargeted object are also deleted. For example, deleting a CatalogItem will\nalso delete all of its [CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation)\nchildren.\n\n`BatchDeleteCatalogObjects` succeeds even if only a portion of the targeted\nIDs can be deleted. The response will only include IDs that were\nactually deleted.',
      successDescription: 'Success',
    })
    .input(BatchDeleteCatalogObjectsRequestSchema)
    .output(BatchDeleteCatalogObjectsResponseSchema),
  postV2CatalogBatchRetrieve: oc
    .route({
      method: 'POST',
      path: '/v2/catalog/batch-retrieve',
      tags: ['Catalog'],
      summary: 'BatchRetrieveCatalogObjects',
      description:
        'Returns a set of objects based on the provided ID.\nEach [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) returned in the set includes all of its\nchild information including: all of its\n[CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation) objects, references to\nits [CatalogModifierList](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogModifierList) objects, and the ids of\nany [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects that apply to it.',
      successDescription: 'Success',
    })
    .input(BatchRetrieveCatalogObjectsRequestSchema)
    .output(BatchRetrieveCatalogObjectsResponseSchema),
  postV2CatalogBatchUpsert: oc
    .route({
      method: 'POST',
      path: '/v2/catalog/batch-upsert',
      tags: ['Catalog'],
      summary: 'BatchUpsertCatalogObjects',
      description:
        'Creates or updates up to 10,000 target objects based on the provided\nlist of objects. The target objects are grouped into batches and each batch is\ninserted/updated in an all-or-nothing manner. If an object within a batch is\nmalformed in some way, or violates a database constraint, the entire batch\ncontaining that item will be disregarded. However, other batches in the same\nrequest may still succeed. Each batch may contain up to 1,000 objects, and\nbatches will be processed in order as long as the total object count for the\nrequest (items, variations, modifier lists, discounts, and taxes) is no more\nthan 10,000.',
      successDescription: 'Success',
    })
    .input(BatchUpsertCatalogObjectsRequestSchema)
    .output(BatchUpsertCatalogObjectsResponseSchema),
  getV2CatalogInfo: oc
    .route({
      method: 'GET',
      path: '/v2/catalog/info',
      tags: ['Catalog'],
      summary: 'CatalogInfo',
      description:
        'Retrieves information about the Square Catalog API, such as batch size\nlimits that can be used by the `BatchUpsertCatalogObjects` endpoint.',
      successDescription: 'Success',
    })
    .output(CatalogInfoResponseSchema),
  getV2CatalogList: oc
    .route({
      method: 'GET',
      path: '/v2/catalog/list',
      tags: ['Catalog'],
      summary: 'ListCatalog',
      description:
        'Returns a list of [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject)s that includes\nall objects of a set of desired types (for example, all [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)\nand [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects) in the catalog. The `types` parameter\nis specified as a comma-separated list of valid [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) types:\n`ITEM`, `ITEM_VARIATION`, `MODIFIER`, `MODIFIER_LIST`, `CATEGORY`, `DISCOUNT`, `TAX`, `IMAGE`.\n\n__Important:__ ListCatalog does not return deleted catalog items. To retrieve\ndeleted catalog items, use [SearchCatalogObjects](https://developer.squareup.com/reference/square_2021-08-18/catalog-api/search-catalog-objects)\nand set the `include_deleted_objects` attribute value to `true`.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        types: v.optional(v.string()),
        catalog_version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ListCatalogResponseSchema),
  postV2CatalogObject: oc
    .route({
      method: 'POST',
      path: '/v2/catalog/object',
      tags: ['Catalog'],
      summary: 'UpsertCatalogObject',
      description:
        'Creates or updates the target [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject).',
      successDescription: 'Success',
    })
    .input(UpsertCatalogObjectRequestSchema)
    .output(UpsertCatalogObjectResponseSchema),
  getV2CatalogObjectObjectId: oc
    .route({
      method: 'GET',
      path: '/v2/catalog/object/{object_id}',
      tags: ['Catalog'],
      summary: 'RetrieveCatalogObject',
      description:
        'Returns a single [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) as a\n[CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) based on the provided ID. The returned\nobject includes all of the relevant [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)\ninformation including: [CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation)\nchildren, references to its\n[CatalogModifierList](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogModifierList) objects, and the ids of\nany [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects that apply to it.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        object_id: v.string(),
        include_related_objects: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        catalog_version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(RetrieveCatalogObjectResponseSchema),
  deleteV2CatalogObjectObjectId: oc
    .route({
      method: 'DELETE',
      path: '/v2/catalog/object/{object_id}',
      tags: ['Catalog'],
      summary: 'DeleteCatalogObject',
      description:
        'Deletes a single [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) based on the\nprovided ID and returns the set of successfully deleted IDs in the response.\nDeletion is a cascading event such that all children of the targeted object\nare also deleted. For example, deleting a [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem)\nwill also delete all of its\n[CatalogItemVariation](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItemVariation) children.',
      successDescription: 'Success',
    })
    .input(v.object({ object_id: v.string() }))
    .output(DeleteCatalogObjectResponseSchema),
  postV2CatalogSearch: oc
    .route({
      method: 'POST',
      path: '/v2/catalog/search',
      tags: ['Catalog'],
      summary: 'SearchCatalogObjects',
      description:
        'Searches for [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) of any type by matching supported search attribute values,\nexcluding custom attribute values on items or item variations, against one or more of the specified query expressions.\n\nThis (`SearchCatalogObjects`) endpoint differs from the [SearchCatalogItems](https://developer.squareup.com/reference/square_2021-08-18/catalog-api/search-catalog-items)\nendpoint in the following aspects:\n\n- `SearchCatalogItems` can only search for items or item variations, whereas `SearchCatalogObjects` can search for any type of catalog objects.\n- `SearchCatalogItems` supports the custom attribute query filters to return items or item variations that contain custom attribute values, where `SearchCatalogObjects` does not.\n- `SearchCatalogItems` does not support the `include_deleted_objects` filter to search for deleted items or item variations, whereas `SearchCatalogObjects` does.\n- The both endpoints have different call conventions, including the query filter formats.',
      successDescription: 'Success',
    })
    .input(SearchCatalogObjectsRequestSchema)
    .output(SearchCatalogObjectsResponseSchema),
  postV2CatalogSearchCatalogItems: oc
    .route({
      method: 'POST',
      path: '/v2/catalog/search-catalog-items',
      tags: ['Catalog'],
      summary: 'SearchCatalogItems',
      description:
        'Searches for catalog items or item variations by matching supported search attribute values, including\ncustom attribute values, against one or more of the specified query expressions.\n\nThis (`SearchCatalogItems`) endpoint differs from the [SearchCatalogObjects](https://developer.squareup.com/reference/square_2021-08-18/catalog-api/search-catalog-objects)\nendpoint in the following aspects:\n\n- `SearchCatalogItems` can only search for items or item variations, whereas `SearchCatalogObjects` can search for any type of catalog objects.\n- `SearchCatalogItems` supports the custom attribute query filters to return items or item variations that contain custom attribute values, where `SearchCatalogObjects` does not.\n- `SearchCatalogItems` does not support the `include_deleted_objects` filter to search for deleted items or item variations, whereas `SearchCatalogObjects` does.\n- The both endpoints use different call conventions, including the query filter formats.',
      successDescription: 'Success',
    })
    .input(SearchCatalogItemsRequestSchema)
    .output(SearchCatalogItemsResponseSchema),
  postV2CatalogUpdateItemModifierLists: oc
    .route({
      method: 'POST',
      path: '/v2/catalog/update-item-modifier-lists',
      tags: ['Catalog'],
      summary: 'UpdateItemModifierLists',
      description:
        'Updates the [CatalogModifierList](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogModifierList) objects\nthat apply to the targeted [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) without having\nto perform an upsert on the entire item.',
      successDescription: 'Success',
    })
    .input(UpdateItemModifierListsRequestSchema)
    .output(UpdateItemModifierListsResponseSchema),
  postV2CatalogUpdateItemTaxes: oc
    .route({
      method: 'POST',
      path: '/v2/catalog/update-item-taxes',
      tags: ['Catalog'],
      summary: 'UpdateItemTaxes',
      description:
        'Updates the [CatalogTax](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogTax) objects that apply to the\ntargeted [CatalogItem](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogItem) without having to perform an\nupsert on the entire item.',
      successDescription: 'Success',
    })
    .input(UpdateItemTaxesRequestSchema)
    .output(UpdateItemTaxesResponseSchema),
  getV2Customers: oc
    .route({
      method: 'GET',
      path: '/v2/customers',
      tags: ['Customers'],
      summary: 'ListCustomers',
      description:
        'Lists customer profiles associated with a Square account.\n\nUnder normal operating conditions, newly created or updated customer profiles become available\nfor the listing operation in well under 30 seconds. Occasionally, propagation of the new or updated\nprofiles can take closer to one minute or longer, especially during network incidents and outages.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort_field: v.optional(v.string()),
        sort_order: v.optional(v.string()),
      }),
    )
    .output(ListCustomersResponseSchema),
  postV2Customers: oc
    .route({
      method: 'POST',
      path: '/v2/customers',
      tags: ['Customers'],
      summary: 'CreateCustomer',
      description:
        'Creates a new customer for a business.\n\nYou must provide at least one of the following values in your request to this\nendpoint:\n\n- `given_name`\n- `family_name`\n- `company_name`\n- `email_address`\n- `phone_number`',
      successDescription: 'Success',
    })
    .input(CreateCustomerRequestSchema)
    .output(CreateCustomerResponseSchema),
  getV2CustomersGroups: oc
    .route({
      method: 'GET',
      path: '/v2/customers/groups',
      tags: ['CustomerGroups'],
      summary: 'ListCustomerGroups',
      description: 'Retrieves the list of customer groups of a business.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListCustomerGroupsResponseSchema),
  postV2CustomersGroups: oc
    .route({
      method: 'POST',
      path: '/v2/customers/groups',
      tags: ['CustomerGroups'],
      summary: 'CreateCustomerGroup',
      description:
        'Creates a new customer group for a business.\n\nThe request must include the `name` value of the group.',
      successDescription: 'Success',
    })
    .input(CreateCustomerGroupRequestSchema)
    .output(CreateCustomerGroupResponseSchema),
  getV2CustomersGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/v2/customers/groups/{group_id}',
      tags: ['CustomerGroups'],
      summary: 'RetrieveCustomerGroup',
      description: 'Retrieves a specific customer group as identified by the `group_id` value.',
      successDescription: 'Success',
    })
    .input(v.object({ group_id: v.string() }))
    .output(RetrieveCustomerGroupResponseSchema),
  putV2CustomersGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/v2/customers/groups/{group_id}',
      tags: ['CustomerGroups'],
      summary: 'UpdateCustomerGroup',
      description: 'Updates a customer group as identified by the `group_id` value.',
      successDescription: 'Success',
    })
    .input(v.object({ group_id: v.string(), group: CustomerGroupSchema }))
    .output(UpdateCustomerGroupResponseSchema),
  deleteV2CustomersGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/v2/customers/groups/{group_id}',
      tags: ['CustomerGroups'],
      summary: 'DeleteCustomerGroup',
      description: 'Deletes a customer group as identified by the `group_id` value.',
      successDescription: 'Success',
    })
    .input(v.object({ group_id: v.string() }))
    .output(DeleteCustomerGroupResponseSchema),
  postV2CustomersSearch: oc
    .route({
      method: 'POST',
      path: '/v2/customers/search',
      tags: ['Customers'],
      summary: 'SearchCustomers',
      description:
        'Searches the customer profiles associated with a Square account using a supported query filter.\n\nCalling `SearchCustomers` without any explicit query filter returns all\ncustomer profiles ordered alphabetically based on `given_name` and\n`family_name`.\n\nUnder normal operating conditions, newly created or updated customer profiles become available\nfor the search operation in well under 30 seconds. Occasionally, propagation of the new or updated\nprofiles can take closer to one minute or longer, especially during network incidents and outages.',
      successDescription: 'Success',
    })
    .input(SearchCustomersRequestSchema)
    .output(SearchCustomersResponseSchema),
  getV2CustomersSegments: oc
    .route({
      method: 'GET',
      path: '/v2/customers/segments',
      tags: ['CustomerSegments'],
      summary: 'ListCustomerSegments',
      description: 'Retrieves the list of customer segments of a business.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListCustomerSegmentsResponseSchema),
  getV2CustomersSegmentsSegmentId: oc
    .route({
      method: 'GET',
      path: '/v2/customers/segments/{segment_id}',
      tags: ['CustomerSegments'],
      summary: 'RetrieveCustomerSegment',
      description: 'Retrieves a specific customer segment as identified by the `segment_id` value.',
      successDescription: 'Success',
    })
    .input(v.object({ segment_id: v.string() }))
    .output(RetrieveCustomerSegmentResponseSchema),
  getV2CustomersCustomerId: oc
    .route({
      method: 'GET',
      path: '/v2/customers/{customer_id}',
      tags: ['Customers'],
      summary: 'RetrieveCustomer',
      description: 'Returns details for a single customer.',
      successDescription: 'Success',
    })
    .input(v.object({ customer_id: v.string() }))
    .output(RetrieveCustomerResponseSchema),
  putV2CustomersCustomerId: oc
    .route({
      method: 'PUT',
      path: '/v2/customers/{customer_id}',
      tags: ['Customers'],
      summary: 'UpdateCustomer',
      description:
        'Updates a customer profile. To change an attribute, specify the new value. To remove an attribute, specify the value as an empty string or empty object.\n\nAs a best practice, you should include the `version` field in the request to enable [optimistic concurrency](https://developer.squareup.com/docs/working-with-apis/optimistic-concurrency) control. The value must be set to the current version of the customer profile.\n\nTo update a customer profile that was created by merging existing profiles, you must use the ID of the newly created profile.\n\nYou cannot use this endpoint to change cards on file. To make changes, use the [Cards API](https://developer.squareup.com/reference/square_2021-08-18/cards-api) or [Gift Cards API](https://developer.squareup.com/reference/square_2021-08-18/gift-cards-api).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        customer_id: v.string(),
        address: v.optional(AddressSchema),
        birthday: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The birthday associated with the customer profile, in RFC 3339 format. The year is optional. The timezone and time are not allowed.\nFor example, `0000-09-21T00:00:00-00:00` represents a birthday on September 21 and `1998-09-21T00:00:00-00:00` represents a birthday on September 21, 1998.\nYou can also specify this value in `YYYY-MM-DD` format.',
            ),
          ),
        ),
        company_name: v.optional(
          v.pipe(
            v.string(),
            v.description('A business name associated with the customer profile.'),
          ),
        ),
        email_address: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address associated with the customer profile.'),
          ),
        ),
        family_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The family name (that is, the last name) associated with the customer profile.',
            ),
          ),
        ),
        given_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The given name (that is, the first name) associated with the customer profile.',
            ),
          ),
        ),
        nickname: v.optional(
          v.pipe(v.string(), v.description('A nickname for the customer profile.')),
        ),
        note: v.optional(
          v.pipe(v.string(), v.description('A custom note associated with the customer profile.')),
        ),
        phone_number: v.optional(
          v.pipe(
            v.string(),
            v.description('The 11-digit phone number associated with the customer profile.'),
          ),
        ),
        reference_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional second ID used to associate the customer profile with an\nentity in another system.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The current version of the customer profile.\n\nAs a best practice, you should include this field to enable [optimistic concurrency](https://developer.squareup.com/docs/working-with-apis/optimistic-concurrency) control. For more information, see [Update a customer profile](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#update-a-customer-profile).',
            ),
          ),
        ),
      }),
    )
    .output(UpdateCustomerResponseSchema),
  deleteV2CustomersCustomerId: oc
    .route({
      method: 'DELETE',
      path: '/v2/customers/{customer_id}',
      tags: ['Customers'],
      summary: 'DeleteCustomer',
      description:
        'Deletes a customer profile from a business. This operation also unlinks any associated cards on file. \n\nAs a best practice, you should include the `version` field in the request to enable [optimistic concurrency](https://developer.squareup.com/docs/working-with-apis/optimistic-concurrency) control. The value must be set to the current version of the customer profile. \n\nTo delete a customer profile that was created by merging existing profiles, you must use the ID of the newly created profile.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        customer_id: v.string(),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(DeleteCustomerResponseSchema),
  postV2CustomersCustomerIdCards: oc
    .route({
      method: 'POST',
      path: '/v2/customers/{customer_id}/cards',
      tags: ['Customers'],
      summary: 'CreateCustomerCard',
      description:
        'Adds a card on file to an existing customer.\n\nAs with charges, calls to `CreateCustomerCard` are idempotent. Multiple\ncalls with the same card nonce return the same card record that was created\nwith the provided nonce during the _first_ call.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        customer_id: v.string(),
        billing_address: v.optional(AddressSchema),
        card_nonce: v.pipe(
          v.string(),
          v.description(
            'A card nonce representing the credit card to link to the customer.\n\nCard nonces are generated by the Square payment form when customers enter\ntheir card information. For more information, see\n[Walkthrough: Integrate Square Payments in a Website](https://developer.squareup.com/docs/web-payments/take-card-payment).\n\n__NOTE:__ Card nonces generated by digital wallets (such as Apple Pay)\ncannot be used to create a customer card.',
          ),
        ),
        cardholder_name: v.optional(
          v.pipe(v.string(), v.description('The full name printed on the credit card.')),
        ),
        verification_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An identifying token generated by [Payments.verifyBuyer()](https://developer.squareup.com/reference/sdks/web/payments/objects/Payments#Payments.verifyBuyer).\nVerification tokens encapsulate customer device information and 3-D Secure\nchallenge results to indicate that Square has verified the buyer identity.',
            ),
          ),
        ),
      }),
    )
    .output(CreateCustomerCardResponseSchema),
  deleteV2CustomersCustomerIdCardsCardId: oc
    .route({
      method: 'DELETE',
      path: '/v2/customers/{customer_id}/cards/{card_id}',
      tags: ['Customers'],
      summary: 'DeleteCustomerCard',
      description: 'Removes a card on file from a customer.',
      successDescription: 'Success',
    })
    .input(v.object({ customer_id: v.string(), card_id: v.string() }))
    .output(DeleteCustomerCardResponseSchema),
  putV2CustomersCustomerIdGroupsGroupId: oc
    .route({
      method: 'PUT',
      path: '/v2/customers/{customer_id}/groups/{group_id}',
      tags: ['Customers'],
      summary: 'AddGroupToCustomer',
      description:
        'Adds a group membership to a customer.\n\nThe customer is identified by the `customer_id` value\nand the customer group is identified by the `group_id` value.',
      successDescription: 'Success',
    })
    .input(v.object({ customer_id: v.string(), group_id: v.string() }))
    .output(AddGroupToCustomerResponseSchema),
  deleteV2CustomersCustomerIdGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/v2/customers/{customer_id}/groups/{group_id}',
      tags: ['Customers'],
      summary: 'RemoveGroupFromCustomer',
      description:
        'Removes a group membership from a customer.\n\nThe customer is identified by the `customer_id` value\nand the customer group is identified by the `group_id` value.',
      successDescription: 'Success',
    })
    .input(v.object({ customer_id: v.string(), group_id: v.string() }))
    .output(RemoveGroupFromCustomerResponseSchema),
  getV2DevicesCodes: oc
    .route({
      method: 'GET',
      path: '/v2/devices/codes',
      tags: ['Devices'],
      summary: 'ListDeviceCodes',
      description: 'Lists all DeviceCodes associated with the merchant.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        location_id: v.optional(v.string()),
        product_type: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    )
    .output(ListDeviceCodesResponseSchema),
  postV2DevicesCodes: oc
    .route({
      method: 'POST',
      path: '/v2/devices/codes',
      tags: ['Devices'],
      summary: 'CreateDeviceCode',
      description:
        'Creates a DeviceCode that can be used to login to a Square Terminal device to enter the connected\nterminal mode.',
      successDescription: 'Success',
    })
    .input(CreateDeviceCodeRequestSchema)
    .output(CreateDeviceCodeResponseSchema),
  getV2DevicesCodesId: oc
    .route({
      method: 'GET',
      path: '/v2/devices/codes/{id}',
      tags: ['Devices'],
      summary: 'GetDeviceCode',
      description: 'Retrieves DeviceCode with the associated ID.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetDeviceCodeResponseSchema),
  getV2Disputes: oc
    .route({
      method: 'GET',
      path: '/v2/disputes',
      tags: ['Disputes'],
      summary: 'ListDisputes',
      description: 'Returns a list of disputes associated with a particular account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        states: v.optional(v.string()),
        location_id: v.optional(v.string()),
      }),
    )
    .output(ListDisputesResponseSchema),
  getV2DisputesDisputeId: oc
    .route({
      method: 'GET',
      path: '/v2/disputes/{dispute_id}',
      tags: ['Disputes'],
      summary: 'RetrieveDispute',
      description: 'Returns details about a specific dispute.',
      successDescription: 'Success',
    })
    .input(v.object({ dispute_id: v.string() }))
    .output(RetrieveDisputeResponseSchema),
  postV2DisputesDisputeIdAccept: oc
    .route({
      method: 'POST',
      path: '/v2/disputes/{dispute_id}/accept',
      tags: ['Disputes'],
      summary: 'AcceptDispute',
      description:
        'Accepts the loss on a dispute. Square returns the disputed amount to the cardholder and\nupdates the dispute state to ACCEPTED.\n\nSquare debits the disputed amount from the seller’s Square account. If the Square account\ndoes not have sufficient funds, Square debits the associated bank account.',
      successDescription: 'Success',
    })
    .input(v.object({ dispute_id: v.string() }))
    .output(AcceptDisputeResponseSchema),
  getV2DisputesDisputeIdEvidence: oc
    .route({
      method: 'GET',
      path: '/v2/disputes/{dispute_id}/evidence',
      tags: ['Disputes'],
      summary: 'ListDisputeEvidence',
      description: 'Returns a list of evidence associated with a dispute.',
      successDescription: 'Success',
    })
    .input(v.object({ dispute_id: v.string(), cursor: v.optional(v.string()) }))
    .output(ListDisputeEvidenceResponseSchema),
  postV2DisputesDisputeIdEvidenceText: oc
    .route({
      method: 'POST',
      path: '/v2/disputes/{dispute_id}/evidence-text',
      tags: ['Disputes'],
      summary: 'CreateDisputeEvidenceText',
      description: 'Uploads text to use as evidence for a dispute challenge.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        dispute_id: v.string(),
        evidence_text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description('The evidence string.'),
        ),
        evidence_type: v.optional(
          v.pipe(v.string(), v.description('The type of evidence you are uploading.')),
        ),
        idempotency_key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
          v.description(
            'The Unique ID. For more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          ),
        ),
      }),
    )
    .output(CreateDisputeEvidenceTextResponseSchema),
  getV2DisputesDisputeIdEvidenceEvidenceId: oc
    .route({
      method: 'GET',
      path: '/v2/disputes/{dispute_id}/evidence/{evidence_id}',
      tags: ['Disputes'],
      summary: 'RetrieveDisputeEvidence',
      description:
        'Returns the evidence metadata specified by the evidence ID in the request URL path\n\nYou must maintain a copy of the evidence you upload if you want to reference it later. You cannot\ndownload the evidence after you upload it.',
      successDescription: 'Success',
    })
    .input(v.object({ dispute_id: v.string(), evidence_id: v.string() }))
    .output(RetrieveDisputeEvidenceResponseSchema),
  deleteV2DisputesDisputeIdEvidenceEvidenceId: oc
    .route({
      method: 'DELETE',
      path: '/v2/disputes/{dispute_id}/evidence/{evidence_id}',
      tags: ['Disputes'],
      summary: 'DeleteDisputeEvidence',
      description:
        'Removes specified evidence from a dispute.\n\nSquare does not send the bank any evidence that is removed. Also, you cannot remove evidence after\nsubmitting it to the bank using [SubmitEvidence](https://developer.squareup.com/reference/square_2021-08-18/disputes-api/submit-evidence).',
      successDescription: 'Success',
    })
    .input(v.object({ dispute_id: v.string(), evidence_id: v.string() }))
    .output(DeleteDisputeEvidenceResponseSchema),
  postV2DisputesDisputeIdSubmitEvidence: oc
    .route({
      method: 'POST',
      path: '/v2/disputes/{dispute_id}/submit-evidence',
      tags: ['Disputes'],
      summary: 'SubmitEvidence',
      description:
        "Submits evidence to the cardholder's bank.\n\nBefore submitting evidence, Square compiles all available evidence. This includes evidence uploaded\nusing the [CreateDisputeEvidenceFile](https://developer.squareup.com/reference/square_2021-08-18/disputes-api/create-dispute-evidence-file) and\n[CreateDisputeEvidenceText](https://developer.squareup.com/reference/square_2021-08-18/disputes-api/create-dispute-evidence-text) endpoints and\nevidence automatically provided by Square, when available.",
      successDescription: 'Success',
    })
    .input(v.object({ dispute_id: v.string() }))
    .output(SubmitEvidenceResponseSchema),
  getV2Employees: oc
    .route({
      method: 'GET',
      path: '/v2/employees',
      tags: ['Employees'],
      summary: 'ListEmployees',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.optional(v.string()),
        status: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListEmployeesResponseSchema),
  getV2EmployeesId: oc
    .route({
      method: 'GET',
      path: '/v2/employees/{id}',
      tags: ['Employees'],
      summary: 'RetrieveEmployee',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(RetrieveEmployeeResponseSchema),
  getV2GiftCards: oc
    .route({
      method: 'GET',
      path: '/v2/gift-cards',
      tags: ['GiftCards'],
      summary: 'ListGiftCards',
      description:
        'Lists all gift cards. You can specify optional filters to retrieve \na subset of the gift cards.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        type: v.optional(v.string()),
        state: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        customer_id: v.optional(v.string()),
      }),
    )
    .output(ListGiftCardsResponseSchema),
  postV2GiftCards: oc
    .route({
      method: 'POST',
      path: '/v2/gift-cards',
      tags: ['GiftCards'],
      summary: 'CreateGiftCard',
      description:
        'Creates a digital gift card or registers a physical (plastic) gift card. You must activate the gift card before \nit can be used for payment. For more information, see \n[Selling gift cards](https://developer.squareup.com/docs/gift-cards/using-gift-cards-api#selling-square-gift-cards).',
      successDescription: 'Success',
    })
    .input(CreateGiftCardRequestSchema)
    .output(CreateGiftCardResponseSchema),
  getV2GiftCardsActivities: oc
    .route({
      method: 'GET',
      path: '/v2/gift-cards/activities',
      tags: ['GiftCardActivities'],
      summary: 'ListGiftCardActivities',
      description:
        "Lists gift card activities. By default, you get gift card activities for all\ngift cards in the seller's account. You can optionally specify query parameters to\nfilter the list. For example, you can get a list of gift card activities for a gift card,\nfor all gift cards in a specific region, or for activities within a time window.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        gift_card_id: v.optional(v.string()),
        type: v.optional(v.string()),
        location_id: v.optional(v.string()),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        sort_order: v.optional(v.string()),
      }),
    )
    .output(ListGiftCardActivitiesResponseSchema),
  postV2GiftCardsActivities: oc
    .route({
      method: 'POST',
      path: '/v2/gift-cards/activities',
      tags: ['GiftCardActivities'],
      summary: 'CreateGiftCardActivity',
      description:
        'Creates a gift card activity. For more information, see \n[GiftCardActivity](https://developer.squareup.com/docs/gift-cards/using-gift-cards-api#giftcardactivity) and \n[Using activated gift cards](https://developer.squareup.com/docs/gift-cards/using-gift-cards-api#using-activated-gift-cards).',
      successDescription: 'Success',
    })
    .input(CreateGiftCardActivityRequestSchema)
    .output(CreateGiftCardActivityResponseSchema),
  postV2GiftCardsFromGan: oc
    .route({
      method: 'POST',
      path: '/v2/gift-cards/from-gan',
      tags: ['GiftCards'],
      summary: 'RetrieveGiftCardFromGAN',
      description: 'Retrieves a gift card using the gift card account number (GAN).',
      successDescription: 'Success',
    })
    .input(RetrieveGiftCardFromGANRequestSchema)
    .output(RetrieveGiftCardFromGANResponseSchema),
  postV2GiftCardsFromNonce: oc
    .route({
      method: 'POST',
      path: '/v2/gift-cards/from-nonce',
      tags: ['GiftCards'],
      summary: 'RetrieveGiftCardFromNonce',
      description:
        'Retrieves a gift card using a nonce (a secure token) that represents the gift card.',
      successDescription: 'Success',
    })
    .input(RetrieveGiftCardFromNonceRequestSchema)
    .output(RetrieveGiftCardFromNonceResponseSchema),
  postV2GiftCardsGiftCardIdLinkCustomer: oc
    .route({
      method: 'POST',
      path: '/v2/gift-cards/{gift_card_id}/link-customer',
      tags: ['GiftCards'],
      summary: 'LinkCustomerToGiftCard',
      description: 'Links a customer to a gift card',
      successDescription: 'Success',
    })
    .input(
      v.object({
        gift_card_id: v.string(),
        customer_id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(191)),
          v.description('The ID of the customer to be linked.'),
        ),
      }),
    )
    .output(LinkCustomerToGiftCardResponseSchema),
  postV2GiftCardsGiftCardIdUnlinkCustomer: oc
    .route({
      method: 'POST',
      path: '/v2/gift-cards/{gift_card_id}/unlink-customer',
      tags: ['GiftCards'],
      summary: 'UnlinkCustomerFromGiftCard',
      description: 'Unlinks a customer from a gift card',
      successDescription: 'Success',
    })
    .input(
      v.object({
        gift_card_id: v.string(),
        customer_id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(191)),
          v.description(''),
        ),
      }),
    )
    .output(UnlinkCustomerFromGiftCardResponseSchema),
  getV2GiftCardsId: oc
    .route({
      method: 'GET',
      path: '/v2/gift-cards/{id}',
      tags: ['GiftCards'],
      summary: 'RetrieveGiftCard',
      description: 'Retrieves a gift card using its ID.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(RetrieveGiftCardResponseSchema),
  getV2InventoryAdjustmentAdjustmentId: oc
    .route({
      method: 'GET',
      path: '/v2/inventory/adjustment/{adjustment_id}',
      tags: ['Inventory'],
      summary: 'DeprecatedRetrieveInventoryAdjustment',
      description:
        'Deprecated version of [RetrieveInventoryAdjustment](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/retrieve-inventory-adjustment) after the endpoint URL \nis updated to conform to the standard convention.',
      successDescription: 'Success',
    })
    .input(v.object({ adjustment_id: v.string() }))
    .output(RetrieveInventoryAdjustmentResponseSchema),
  getV2InventoryAdjustmentsAdjustmentId: oc
    .route({
      method: 'GET',
      path: '/v2/inventory/adjustments/{adjustment_id}',
      tags: ['Inventory'],
      summary: 'RetrieveInventoryAdjustment',
      description:
        'Returns the [InventoryAdjustment](https://developer.squareup.com/reference/square_2021-08-18/objects/InventoryAdjustment) object\nwith the provided `adjustment_id`.',
      successDescription: 'Success',
    })
    .input(v.object({ adjustment_id: v.string() }))
    .output(RetrieveInventoryAdjustmentResponseSchema),
  postV2InventoryBatchChange: oc
    .route({
      method: 'POST',
      path: '/v2/inventory/batch-change',
      tags: ['Inventory'],
      summary: 'DeprecatedBatchChangeInventory',
      description:
        'Deprecated version of [BatchChangeInventory](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-change-inventory) after the endpoint URL \nis updated to conform to the standard convention.',
      successDescription: 'Success',
    })
    .input(BatchChangeInventoryRequestSchema)
    .output(BatchChangeInventoryResponseSchema),
  postV2InventoryBatchRetrieveChanges: oc
    .route({
      method: 'POST',
      path: '/v2/inventory/batch-retrieve-changes',
      tags: ['Inventory'],
      summary: 'DeprecatedBatchRetrieveInventoryChanges',
      description:
        'Deprecated version of [BatchRetrieveInventoryChanges](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-retrieve-inventory-changes) after the endpoint URL \nis updated to conform to the standard convention.',
      successDescription: 'Success',
    })
    .input(BatchRetrieveInventoryChangesRequestSchema)
    .output(BatchRetrieveInventoryChangesResponseSchema),
  postV2InventoryBatchRetrieveCounts: oc
    .route({
      method: 'POST',
      path: '/v2/inventory/batch-retrieve-counts',
      tags: ['Inventory'],
      summary: 'DeprecatedBatchRetrieveInventoryCounts',
      description:
        'Deprecated version of [BatchRetrieveInventoryCounts](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-retrieve-inventory-counts) after the endpoint URL \nis updated to conform to the standard convention.',
      successDescription: 'Success',
    })
    .input(BatchRetrieveInventoryCountsRequestSchema)
    .output(BatchRetrieveInventoryCountsResponseSchema),
  postV2InventoryChangesBatchCreate: oc
    .route({
      method: 'POST',
      path: '/v2/inventory/changes/batch-create',
      tags: ['Inventory'],
      summary: 'BatchChangeInventory',
      description:
        'Applies adjustments and counts to the provided item quantities.\n\nOn success: returns the current calculated counts for all objects\nreferenced in the request.\nOn failure: returns a list of related errors.',
      successDescription: 'Success',
    })
    .input(BatchChangeInventoryRequestSchema)
    .output(BatchChangeInventoryResponseSchema),
  postV2InventoryChangesBatchRetrieve: oc
    .route({
      method: 'POST',
      path: '/v2/inventory/changes/batch-retrieve',
      tags: ['Inventory'],
      summary: 'BatchRetrieveInventoryChanges',
      description:
        'Returns historical physical counts and adjustments based on the\nprovided filter criteria.\n\nResults are paginated and sorted in ascending order according their\n`occurred_at` timestamp (oldest first).\n\nBatchRetrieveInventoryChanges is a catch-all query endpoint for queries\nthat cannot be handled by other, simpler endpoints.',
      successDescription: 'Success',
    })
    .input(BatchRetrieveInventoryChangesRequestSchema)
    .output(BatchRetrieveInventoryChangesResponseSchema),
  postV2InventoryCountsBatchRetrieve: oc
    .route({
      method: 'POST',
      path: '/v2/inventory/counts/batch-retrieve',
      tags: ['Inventory'],
      summary: 'BatchRetrieveInventoryCounts',
      description:
        'Returns current counts for the provided\n[CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject)s at the requested\n[Location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location)s.\n\nResults are paginated and sorted in descending order according to their\n`calculated_at` timestamp (newest first).\n\nWhen `updated_after` is specified, only counts that have changed since that\ntime (based on the server timestamp for the most recent change) are\nreturned. This allows clients to perform a "sync" operation, for example\nin response to receiving a Webhook notification.',
      successDescription: 'Success',
    })
    .input(BatchRetrieveInventoryCountsRequestSchema)
    .output(BatchRetrieveInventoryCountsResponseSchema),
  getV2InventoryPhysicalCountPhysicalCountId: oc
    .route({
      method: 'GET',
      path: '/v2/inventory/physical-count/{physical_count_id}',
      tags: ['Inventory'],
      summary: 'DeprecatedRetrieveInventoryPhysicalCount',
      description:
        'Deprecated version of [RetrieveInventoryPhysicalCount](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/retrieve-inventory-physical-count) after the endpoint URL \nis updated to conform to the standard convention.',
      successDescription: 'Success',
    })
    .input(v.object({ physical_count_id: v.string() }))
    .output(RetrieveInventoryPhysicalCountResponseSchema),
  getV2InventoryPhysicalCountsPhysicalCountId: oc
    .route({
      method: 'GET',
      path: '/v2/inventory/physical-counts/{physical_count_id}',
      tags: ['Inventory'],
      summary: 'RetrieveInventoryPhysicalCount',
      description:
        'Returns the [InventoryPhysicalCount](https://developer.squareup.com/reference/square_2021-08-18/objects/InventoryPhysicalCount)\nobject with the provided `physical_count_id`.',
      successDescription: 'Success',
    })
    .input(v.object({ physical_count_id: v.string() }))
    .output(RetrieveInventoryPhysicalCountResponseSchema),
  getV2InventoryTransfersTransferId: oc
    .route({
      method: 'GET',
      path: '/v2/inventory/transfers/{transfer_id}',
      tags: ['Inventory'],
      summary: 'RetrieveInventoryTransfer',
      description:
        'Returns the [InventoryTransfer](https://developer.squareup.com/reference/square_2021-08-18/objects/InventoryTransfer) object\nwith the provided `transfer_id`.',
      successDescription: 'Success',
    })
    .input(v.object({ transfer_id: v.string() }))
    .output(RetrieveInventoryTransferResponseSchema),
  getV2InventoryCatalogObjectId: oc
    .route({
      method: 'GET',
      path: '/v2/inventory/{catalog_object_id}',
      tags: ['Inventory'],
      summary: 'RetrieveInventoryCount',
      description:
        'Retrieves the current calculated stock count for a given\n[CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) at a given set of\n[Location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location)s. Responses are paginated and unsorted.\nFor more sophisticated queries, use a batch endpoint.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        catalog_object_id: v.string(),
        location_ids: v.optional(v.string()),
        cursor: v.optional(v.string()),
      }),
    )
    .output(RetrieveInventoryCountResponseSchema),
  getV2InventoryCatalogObjectIdChanges: oc
    .route({
      method: 'GET',
      path: '/v2/inventory/{catalog_object_id}/changes',
      tags: ['Inventory'],
      summary: 'RetrieveInventoryChanges',
      description:
        'Returns a set of physical counts and inventory adjustments for the\nprovided [CatalogObject](https://developer.squareup.com/reference/square_2021-08-18/objects/CatalogObject) at the requested\n[Location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location)s. \n\nYou can achieve the same result by calling [BatchRetrieveInventoryChanges](https://developer.squareup.com/reference/square_2021-08-18/inventory-api/batch-retrieve-inventory-changes) \nand having the `catalog_object_ids` list contain a single element of the `CatalogObject` ID.\n\nResults are paginated and sorted in descending order according to their\n`occurred_at` timestamp (newest first).\n\nThere are no limits on how far back the caller can page. This endpoint can be \nused to display recent changes for a specific item. For more\nsophisticated queries, use a batch endpoint.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        catalog_object_id: v.string(),
        location_ids: v.optional(v.string()),
        cursor: v.optional(v.string()),
      }),
    )
    .output(RetrieveInventoryChangesResponseSchema),
  getV2Invoices: oc
    .route({
      method: 'GET',
      path: '/v2/invoices',
      tags: ['Invoices'],
      summary: 'ListInvoices',
      description:
        'Returns a list of invoices for a given location. The response \nis paginated. If truncated, the response includes a `cursor` that you    \nuse in a subsequent request to retrieve the next set of invoices.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListInvoicesResponseSchema),
  postV2Invoices: oc
    .route({
      method: 'POST',
      path: '/v2/invoices',
      tags: ['Invoices'],
      summary: 'CreateInvoice',
      description:
        "Creates a draft [invoice](https://developer.squareup.com/reference/square_2021-08-18/objects/Invoice) \nfor an order created using the Orders API.\n\nA draft invoice remains in your account and no action is taken. \nYou must publish the invoice before Square can process it (send it to the customer's email address or charge the customer’s card on file).",
      successDescription: 'Success',
    })
    .input(CreateInvoiceRequestSchema)
    .output(CreateInvoiceResponseSchema),
  postV2InvoicesSearch: oc
    .route({
      method: 'POST',
      path: '/v2/invoices/search',
      tags: ['Invoices'],
      summary: 'SearchInvoices',
      description:
        'Searches for invoices from a location specified in \nthe filter. You can optionally specify customers in the filter for whom to \nretrieve invoices. In the current implementation, you can only specify one location and \noptionally one customer.\n\nThe response is paginated. If truncated, the response includes a `cursor` \nthat you use in a subsequent request to retrieve the next set of invoices.',
      successDescription: 'Success',
    })
    .input(SearchInvoicesRequestSchema)
    .output(SearchInvoicesResponseSchema),
  getV2InvoicesInvoiceId: oc
    .route({
      method: 'GET',
      path: '/v2/invoices/{invoice_id}',
      tags: ['Invoices'],
      summary: 'GetInvoice',
      description: 'Retrieves an invoice by invoice ID.',
      successDescription: 'Success',
    })
    .input(v.object({ invoice_id: v.string() }))
    .output(GetInvoiceResponseSchema),
  putV2InvoicesInvoiceId: oc
    .route({
      method: 'PUT',
      path: '/v2/invoices/{invoice_id}',
      tags: ['Invoices'],
      summary: 'UpdateInvoice',
      description:
        'Updates an invoice by modifying fields, clearing fields, or both. For most updates, you can use a sparse \n`Invoice` object to add fields or change values and use the `fields_to_clear` field to specify fields to clear. \nHowever, some restrictions apply. For example, you cannot change the `order_id` or `location_id` field and you \nmust provide the complete `custom_fields` list to update a custom field. Published invoices have additional restrictions.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoice_id: v.string(),
        fields_to_clear: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of fields to clear.\nFor examples, see [Update an invoice](https://developer.squareup.com/docs/invoices-api/overview#update-an-invoice).',
            ),
          ),
        ),
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'A unique string that identifies the `UpdateInvoice` request. If you do not\nprovide `idempotency_key` (or provide an empty string as the value), the endpoint\ntreats each request as independent.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
            ),
          ),
        ),
        invoice: InvoiceSchema,
      }),
    )
    .output(UpdateInvoiceResponseSchema),
  deleteV2InvoicesInvoiceId: oc
    .route({
      method: 'DELETE',
      path: '/v2/invoices/{invoice_id}',
      tags: ['Invoices'],
      summary: 'DeleteInvoice',
      description:
        'Deletes the specified invoice. When an invoice is deleted, the \nassociated order status changes to CANCELED. You can only delete a draft \ninvoice (you cannot delete a published invoice, including one that is scheduled for processing).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoice_id: v.string(),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DeleteInvoiceResponseSchema),
  postV2InvoicesInvoiceIdCancel: oc
    .route({
      method: 'POST',
      path: '/v2/invoices/{invoice_id}/cancel',
      tags: ['Invoices'],
      summary: 'CancelInvoice',
      description:
        'Cancels an invoice. The seller cannot collect payments for \nthe canceled invoice.\n\nYou cannot cancel an invoice in the `DRAFT` state or in a terminal state: `PAID`, `REFUNDED`, `CANCELED`, or `FAILED`.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoice_id: v.string(),
        version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The version of the [invoice](https://developer.squareup.com/reference/square_2021-08-18/objects/Invoice) to cancel.\nIf you do not know the version, you can call \n[GetInvoice](https://developer.squareup.com/reference/square_2021-08-18/invoices-api/get-invoice) or [ListInvoices](https://developer.squareup.com/reference/square_2021-08-18/invoices-api/list-invoices).',
          ),
        ),
      }),
    )
    .output(CancelInvoiceResponseSchema),
  postV2InvoicesInvoiceIdPublish: oc
    .route({
      method: 'POST',
      path: '/v2/invoices/{invoice_id}/publish',
      tags: ['Invoices'],
      summary: 'PublishInvoice',
      description:
        "Publishes the specified draft invoice. \n\nAfter an invoice is published, Square \nfollows up based on the invoice configuration. For example, Square \nsends the invoice to the customer's email address, charges the customer's card on file, or does \nnothing. Square also makes the invoice available on a Square-hosted invoice page. \n\nThe invoice `status` also changes from `DRAFT` to a status \nbased on the invoice configuration. For example, the status changes to `UNPAID` if \nSquare emails the invoice or `PARTIALLY_PAID` if Square charge a card on file for a portion of the \ninvoice amount.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        invoice_id: v.string(),
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'A unique string that identifies the `PublishInvoice` request. If you do not \nprovide `idempotency_key` (or provide an empty string as the value), the endpoint \ntreats each request as independent.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
            ),
          ),
        ),
        version: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The version of the [invoice](https://developer.squareup.com/reference/square_2021-08-18/objects/Invoice) to publish.\nThis must match the current version of the invoice; otherwise, the request is rejected.',
          ),
        ),
      }),
    )
    .output(PublishInvoiceResponseSchema),
  getV2LaborBreakTypes: oc
    .route({
      method: 'GET',
      path: '/v2/labor/break-types',
      tags: ['Labor'],
      summary: 'ListBreakTypes',
      description: 'Returns a paginated list of `BreakType` instances for a business.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListBreakTypesResponseSchema),
  postV2LaborBreakTypes: oc
    .route({
      method: 'POST',
      path: '/v2/labor/break-types',
      tags: ['Labor'],
      summary: 'CreateBreakType',
      description:
        'Creates a new `BreakType`.\n\nA `BreakType` is a template for creating `Break` objects.\nYou must provide the following values in your request to this\nendpoint:\n\n- `location_id`\n- `break_name`\n- `expected_duration`\n- `is_paid`\n\nYou can only have three `BreakType` instances per location. If you attempt to add a fourth\n`BreakType` for a location, an `INVALID_REQUEST_ERROR` "Exceeded limit of 3 breaks per location."\nis returned.',
      successDescription: 'Success',
    })
    .input(CreateBreakTypeRequestSchema)
    .output(CreateBreakTypeResponseSchema),
  getV2LaborBreakTypesId: oc
    .route({
      method: 'GET',
      path: '/v2/labor/break-types/{id}',
      tags: ['Labor'],
      summary: 'GetBreakType',
      description: 'Returns a single `BreakType` specified by `id`.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetBreakTypeResponseSchema),
  putV2LaborBreakTypesId: oc
    .route({
      method: 'PUT',
      path: '/v2/labor/break-types/{id}',
      tags: ['Labor'],
      summary: 'UpdateBreakType',
      description: 'Updates an existing `BreakType`.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), break_type: BreakTypeSchema }))
    .output(UpdateBreakTypeResponseSchema),
  deleteV2LaborBreakTypesId: oc
    .route({
      method: 'DELETE',
      path: '/v2/labor/break-types/{id}',
      tags: ['Labor'],
      summary: 'DeleteBreakType',
      description:
        'Deletes an existing `BreakType`.\n\nA `BreakType` can be deleted even if it is referenced from a `Shift`.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(DeleteBreakTypeResponseSchema),
  getV2LaborEmployeeWages: oc
    .route({
      method: 'GET',
      path: '/v2/labor/employee-wages',
      tags: ['Labor'],
      summary: 'ListEmployeeWages',
      description: 'Returns a paginated list of `EmployeeWage` instances for a business.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        employee_id: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListEmployeeWagesResponseSchema),
  getV2LaborEmployeeWagesId: oc
    .route({
      method: 'GET',
      path: '/v2/labor/employee-wages/{id}',
      tags: ['Labor'],
      summary: 'GetEmployeeWage',
      description: 'Returns a single `EmployeeWage` specified by `id`.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetEmployeeWageResponseSchema),
  postV2LaborShifts: oc
    .route({
      method: 'POST',
      path: '/v2/labor/shifts',
      tags: ['Labor'],
      summary: 'CreateShift',
      description:
        'Creates a new `Shift`.\n\nA `Shift` represents a complete workday for a single employee.\nYou must provide the following values in your request to this\nendpoint:\n\n- `location_id`\n- `employee_id`\n- `start_at`\n\nAn attempt to create a new `Shift` can result in a `BAD_REQUEST` error when:\n- The `status` of the new `Shift` is `OPEN` and the employee has another\nshift with an `OPEN` status.\n- The `start_at` date is in the future.\n- The `start_at` or `end_at` date overlaps another shift for the same employee.\n- The `Break` instances are set in the request and a break `start_at`\nis before the `Shift.start_at`, a break `end_at` is after\nthe `Shift.end_at`, or both.',
      successDescription: 'Success',
    })
    .input(CreateShiftRequestSchema)
    .output(CreateShiftResponseSchema),
  postV2LaborShiftsSearch: oc
    .route({
      method: 'POST',
      path: '/v2/labor/shifts/search',
      tags: ['Labor'],
      summary: 'SearchShifts',
      description:
        'Returns a paginated list of `Shift` records for a business.\nThe list to be returned can be filtered by:\n- Location IDs.\n- Employee IDs.\n- Shift status (`OPEN` and `CLOSED`).\n- Shift start.\n- Shift end.\n- Workday details.\n\nThe list can be sorted by:\n- `start_at`.\n- `end_at`.\n- `created_at`.\n- `updated_at`.',
      successDescription: 'Success',
    })
    .input(SearchShiftsRequestSchema)
    .output(SearchShiftsResponseSchema),
  getV2LaborShiftsId: oc
    .route({
      method: 'GET',
      path: '/v2/labor/shifts/{id}',
      tags: ['Labor'],
      summary: 'GetShift',
      description: 'Returns a single `Shift` specified by `id`.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetShiftResponseSchema),
  putV2LaborShiftsId: oc
    .route({
      method: 'PUT',
      path: '/v2/labor/shifts/{id}',
      tags: ['Labor'],
      summary: 'UpdateShift',
      description:
        'Updates an existing `Shift`.\n\nWhen adding a `Break` to a `Shift`, any earlier `Break` instances in the `Shift` have\nthe `end_at` property set to a valid RFC-3339 datetime string.\n\nWhen closing a `Shift`, all `Break` instances in the `Shift` must be complete with `end_at`\nset on each `Break`.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), shift: ShiftSchema }))
    .output(UpdateShiftResponseSchema),
  deleteV2LaborShiftsId: oc
    .route({
      method: 'DELETE',
      path: '/v2/labor/shifts/{id}',
      tags: ['Labor'],
      summary: 'DeleteShift',
      description: 'Deletes a `Shift`.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(DeleteShiftResponseSchema),
  getV2LaborTeamMemberWages: oc
    .route({
      method: 'GET',
      path: '/v2/labor/team-member-wages',
      tags: ['Labor'],
      summary: 'ListTeamMemberWages',
      description: 'Returns a paginated list of `TeamMemberWage` instances for a business.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        team_member_id: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListTeamMemberWagesResponseSchema),
  getV2LaborTeamMemberWagesId: oc
    .route({
      method: 'GET',
      path: '/v2/labor/team-member-wages/{id}',
      tags: ['Labor'],
      summary: 'GetTeamMemberWage',
      description: 'Returns a single `TeamMemberWage` specified by `id `.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetTeamMemberWageResponseSchema),
  getV2LaborWorkweekConfigs: oc
    .route({
      method: 'GET',
      path: '/v2/labor/workweek-configs',
      tags: ['Labor'],
      summary: 'ListWorkweekConfigs',
      description: 'Returns a list of `WorkweekConfig` instances for a business.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListWorkweekConfigsResponseSchema),
  putV2LaborWorkweekConfigsId: oc
    .route({
      method: 'PUT',
      path: '/v2/labor/workweek-configs/{id}',
      tags: ['Labor'],
      summary: 'UpdateWorkweekConfig',
      description: 'Updates a `WorkweekConfig`.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), workweek_config: WorkweekConfigSchema }))
    .output(UpdateWorkweekConfigResponseSchema),
  getV2Locations: oc
    .route({
      method: 'GET',
      path: '/v2/locations',
      tags: ['Locations'],
      summary: 'ListLocations',
      description:
        'Provides information of all locations of a business.\n\nMany Square API endpoints require a `location_id` parameter.\nThe `id` field of the [`Location`](https://developer.squareup.com/reference/square_2021-08-18/objects/Location) objects returned by this\nendpoint correspond to that `location_id` parameter.',
      successDescription: 'Success',
    })
    .output(ListLocationsResponseSchema),
  postV2Locations: oc
    .route({
      method: 'POST',
      path: '/v2/locations',
      tags: ['Locations'],
      summary: 'CreateLocation',
      description: 'Creates a location.',
      successDescription: 'Success',
    })
    .input(CreateLocationRequestSchema)
    .output(CreateLocationResponseSchema),
  getV2LocationsLocationId: oc
    .route({
      method: 'GET',
      path: '/v2/locations/{location_id}',
      tags: ['Locations'],
      summary: 'RetrieveLocation',
      description:
        'Retrieves details of a location. You can specify "main" \nas the location ID to retrieve details of the \nmain location.',
      successDescription: 'Success',
    })
    .input(v.object({ location_id: v.string() }))
    .output(RetrieveLocationResponseSchema),
  putV2LocationsLocationId: oc
    .route({
      method: 'PUT',
      path: '/v2/locations/{location_id}',
      tags: ['Locations'],
      summary: 'UpdateLocation',
      description: 'Updates a location.',
      successDescription: 'Success',
    })
    .input(v.object({ location_id: v.string(), location: v.optional(LocationSchema) }))
    .output(UpdateLocationResponseSchema),
  postV2LocationsLocationIdCheckouts: oc
    .route({
      method: 'POST',
      path: '/v2/locations/{location_id}/checkouts',
      tags: ['Checkout'],
      summary: 'CreateCheckout',
      description:
        'Links a `checkoutId` to a `checkout_page_url` that customers are\ndirected to in order to provide their payment information using a\npayment processing workflow hosted on connect.squareup.com.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        additional_recipients: v.optional(
          v.pipe(
            v.array(ChargeRequestAdditionalRecipientSchema),
            v.description(
              'The basic primitive of a multi-party transaction. The value is optional.\nThe transaction facilitated by you can be split from here.\n\nIf you provide this value, the `amount_money` value in your `additional_recipients` field\ncannot be more than 90% of the `total_money` calculated by Square for your order.\nThe `location_id` must be a valid seller location where the checkout is occurring.\n\nThis field requires `PAYMENTS_WRITE_ADDITIONAL_RECIPIENTS` OAuth permission.\n\nThis field is currently not supported in the Square Sandbox.',
            ),
          ),
        ),
        ask_for_shipping_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, Square Checkout collects shipping information on your behalf and stores \nthat information with the transaction information in the Square Seller Dashboard.\n\nDefault: `false`.',
            ),
          ),
        ),
        idempotency_key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(192)),
          v.description(
            'A unique string that identifies this checkout among others you have created. It can be\nany valid string but must be unique for every order sent to Square Checkout for a given location ID.\n\nThe idempotency key is used to avoid processing the same order more than once. If you are \nunsure whether a particular checkout was created successfully, you can attempt it again with\nthe same idempotency key and all the same other parameters without worrying about creating duplicates.\n\nYou should use a random number/string generator native to the language\nyou are working in to generate strings for your idempotency keys.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          ),
        ),
        merchant_support_email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(254)),
            v.description(
              "The email address to display on the Square Checkout confirmation page\nand confirmation email that the buyer can use to contact the seller.\n\nIf this value is not set, the confirmation page and email display the\nprimary email address associated with the seller's Square account.\n\nDefault: none; only exists if explicitly set.",
            ),
          ),
        ),
        note: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(60)),
            v.description(
              'An optional note to associate with the `checkout` object.\n\nThis value cannot exceed 60 characters.',
            ),
          ),
        ),
        order: CreateOrderRequestSchema,
        pre_populate_buyer_email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(254)),
            v.description(
              "If provided, the buyer's email is prepopulated on the checkout page\nas an editable text field.\n\nDefault: none; only exists if explicitly set.",
            ),
          ),
        ),
        pre_populate_shipping_address: v.optional(AddressSchema),
        redirect_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(800)),
            v.description(
              'The URL to redirect to after the checkout is completed with `checkoutId`,\n`transactionId`, and `referenceId` appended as URL parameters. For example,\nif the provided redirect URL is `http://www.example.com/order-complete`, a\nsuccessful transaction redirects the customer to:\n\n<pre><code>http://www.example.com/order-complete?checkoutId=xxxxxx&amp;referenceId=xxxxxx&amp;transactionId=xxxxxx</code></pre>\n\nIf you do not provide a redirect URL, Square Checkout displays an order\nconfirmation page on your behalf; however, it is strongly recommended that\nyou provide a redirect URL so you can verify the transaction results and\nfinalize the order through your existing/normal confirmation workflow.\n\nDefault: none; only exists if explicitly set.',
            ),
          ),
        ),
      }),
    )
    .output(CreateCheckoutResponseSchema),
  getV2LocationsLocationIdRefunds: oc
    .route({
      method: 'GET',
      path: '/v2/locations/{location_id}/refunds',
      tags: ['Transactions'],
      summary: 'ListRefunds',
      description:
        "Lists refunds for one of a business's locations.\n\nIn addition to full or partial tender refunds processed through Square APIs,\nrefunds may result from itemized returns or exchanges through Square's\nPoint of Sale applications.\n\nRefunds with a `status` of `PENDING` are not currently included in this\nendpoint's response.\n\nMax results per [page](https://developer.squareup.com/docs/working-with-apis/pagination): 50",
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListRefundsResponseSchema),
  getV2LocationsLocationIdTransactions: oc
    .route({
      method: 'GET',
      path: '/v2/locations/{location_id}/transactions',
      tags: ['Transactions'],
      summary: 'ListTransactions',
      description:
        'Lists transactions for a particular location.\n\nTransactions include payment information from sales and exchanges and refund\ninformation from returns and exchanges.\n\nMax results per [page](https://developer.squareup.com/docs/working-with-apis/pagination): 50',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        cursor: v.optional(v.string()),
      }),
    )
    .output(ListTransactionsResponseSchema),
  postV2LocationsLocationIdTransactions: oc
    .route({
      method: 'POST',
      path: '/v2/locations/{location_id}/transactions',
      tags: ['Transactions'],
      summary: 'Charge',
      description:
        "Charges a card represented by a card nonce or a customer's card on file.\n\nYour request to this endpoint must include _either_:\n\n- A value for the `card_nonce` parameter (to charge a card payment token generated\nwith the Web Payments SDK)\n- Values for the `customer_card_id` and `customer_id` parameters (to charge\na customer's card on file)\n\nIn order for an eCommerce payment to potentially qualify for\n[Square chargeback protection](https://squareup.com/help/article/5394), you\n_must_ provide values for the following parameters in your request:\n\n- `buyer_email_address`\n- At least one of `billing_address` or `shipping_address`\n\nWhen this response is returned, the amount of Square's processing fee might not yet be\ncalculated. To obtain the processing fee, wait about ten seconds and call\n[RetrieveTransaction](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/retrieve-transaction). See the `processing_fee_money`\nfield of each [Tender included](https://developer.squareup.com/reference/square_2021-08-18/objects/Tender) in the transaction.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        additional_recipients: v.optional(
          v.pipe(
            v.array(AdditionalRecipientSchema),
            v.description(
              'The basic primitive of multi-party transaction. The value is optional.\nThe transaction facilitated by you can be split from here.\n\nIf you provide this value, the `amount_money` value in your additional_recipients\nmust not be more than 90% of the `amount_money` value in the charge request.\nThe `location_id` must be the valid location of the app owner merchant.\n\nThis field requires the `PAYMENTS_WRITE_ADDITIONAL_RECIPIENTS` OAuth permission.\n\nThis field is currently not supported in sandbox.',
            ),
          ),
        ),
        amount_money: MoneySchema,
        billing_address: v.optional(AddressSchema),
        buyer_email_address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The buyer's email address, if available. This value is optional,\nbut this transaction is ineligible for chargeback protection if it is not\nprovided.",
            ),
          ),
        ),
        card_nonce: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(192)),
            v.description(
              'A payment token generated from the [Card.tokenize()](https://developer.squareup.com/reference/sdks/web/payments/objects/Card#Card.tokenize) that represents the card\nto charge.\n\nThe application that provides a payment token to this endpoint must be the\n_same application_ that generated the payment token with the Web Payments SDK.\nOtherwise, the nonce is invalid.\n\nDo not provide a value for this field if you provide a value for\n`customer_card_id`.',
            ),
          ),
        ),
        customer_card_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(192)),
            v.description(
              'The ID of the customer card on file to charge. Do\nnot provide a value for this field if you provide a value for `card_nonce`.\n\nIf you provide this value, you _must_ also provide a value for\n`customer_id`.',
            ),
          ),
        ),
        customer_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'The ID of the customer to associate this transaction with. This field\nis required if you provide a value for `customer_card_id`, and optional\notherwise.',
            ),
          ),
        ),
        delay_capture: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, the request will only perform an Auth on the provided\ncard. You can then later perform either a Capture (with the\n[CaptureTransaction](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/capture-transaction) endpoint) or a Void\n(with the [VoidTransaction](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/void-transaction) endpoint).\n\nDefault value: `false`',
            ),
          ),
        ),
        idempotency_key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(192)),
          v.description(
            "A value you specify that uniquely identifies this\ntransaction among transactions you've created.\n\nIf you're unsure whether a particular transaction succeeded,\nyou can reattempt it with the same idempotency key without\nworrying about double-charging the buyer.\n\nSee [Idempotency keys](https://developer.squareup.com/docs/working-with-apis/idempotency) for more information.",
          ),
        ),
        note: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(60)),
            v.description(
              'An optional note to associate with the transaction.\n\nThis value cannot exceed 60 characters.',
            ),
          ),
        ),
        order_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(192)),
            v.description(
              "The ID of the order to associate with this transaction.\n\nIf you provide this value, the `amount_money` value of your request must\n__exactly match__ the value of the order's `total_money` field.",
            ),
          ),
        ),
        reference_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(40)),
            v.description(
              'An optional ID you can associate with the transaction for your own\npurposes (such as to associate the transaction with an entity ID in your\nown database).\n\nThis value cannot exceed 40 characters.',
            ),
          ),
        ),
        shipping_address: v.optional(AddressSchema),
        verification_token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A token generated by SqPaymentForm's verifyBuyer() that represents\ncustomer's device info and 3ds challenge result.",
            ),
          ),
        ),
      }),
    )
    .output(ChargeResponseSchema),
  getV2LocationsLocationIdTransactionsTransactionId: oc
    .route({
      method: 'GET',
      path: '/v2/locations/{location_id}/transactions/{transaction_id}',
      tags: ['Transactions'],
      summary: 'RetrieveTransaction',
      description: 'Retrieves details for a single transaction.',
      successDescription: 'Success',
    })
    .input(v.object({ location_id: v.string(), transaction_id: v.string() }))
    .output(RetrieveTransactionResponseSchema),
  postV2LocationsLocationIdTransactionsTransactionIdCapture: oc
    .route({
      method: 'POST',
      path: '/v2/locations/{location_id}/transactions/{transaction_id}/capture',
      tags: ['Transactions'],
      summary: 'CaptureTransaction',
      description:
        'Captures a transaction that was created with the [Charge](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/charge)\nendpoint with a `delay_capture` value of `true`.\n\n\nSee [Delayed capture transactions](https://developer.squareup.com/docs/payments/transactions/overview#delayed-capture)\nfor more information.',
      successDescription: 'Success',
    })
    .input(v.object({ location_id: v.string(), transaction_id: v.string() }))
    .output(CaptureTransactionResponseSchema),
  postV2LocationsLocationIdTransactionsTransactionIdRefund: oc
    .route({
      method: 'POST',
      path: '/v2/locations/{location_id}/transactions/{transaction_id}/refund',
      tags: ['Transactions'],
      summary: 'CreateRefund',
      description:
        'Initiates a refund for a previously charged tender.\n\nYou must issue a refund within 120 days of the associated payment. See\n[this article](https://squareup.com/help/us/en/article/5060) for more information\non refund behavior.\n\nNOTE: Card-present transactions with Interac credit cards **cannot be\nrefunded using the Connect API**. Interac transactions must refunded\nin-person (e.g., dipping the card using POS app).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        location_id: v.string(),
        transaction_id: v.string(),
        amount_money: MoneySchema,
        idempotency_key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(192)),
          v.description(
            "A value you specify that uniquely identifies this\nrefund among refunds you've created for the tender.\n\nIf you're unsure whether a particular refund succeeded,\nyou can reattempt it with the same idempotency key without\nworrying about duplicating the refund.\n\nSee [Idempotency keys](https://developer.squareup.com/docs/working-with-apis/idempotency) for more information.",
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(192)),
            v.description(
              'A description of the reason for the refund.\n\nDefault value: `Refund via API`',
            ),
          ),
        ),
        tender_id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(192)),
          v.description(
            'The ID of the tender to refund.\n\nA [`Transaction`](https://developer.squareup.com/reference/square_2021-08-18/objects/Transaction) has one or more `tenders` (i.e., methods\nof payment) associated with it, and you refund each tender separately with\nthe Connect API.',
          ),
        ),
      }),
    )
    .output(CreateRefundResponseSchema),
  postV2LocationsLocationIdTransactionsTransactionIdVoid: oc
    .route({
      method: 'POST',
      path: '/v2/locations/{location_id}/transactions/{transaction_id}/void',
      tags: ['Transactions'],
      summary: 'VoidTransaction',
      description:
        'Cancels a transaction that was created with the [Charge](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/charge)\nendpoint with a `delay_capture` value of `true`.\n\n\nSee [Delayed capture transactions](https://developer.squareup.com/docs/payments/transactions/overview#delayed-capture)\nfor more information.',
      successDescription: 'Success',
    })
    .input(v.object({ location_id: v.string(), transaction_id: v.string() }))
    .output(VoidTransactionResponseSchema),
  postV2LoyaltyAccounts: oc
    .route({
      method: 'POST',
      path: '/v2/loyalty/accounts',
      tags: ['Loyalty'],
      summary: 'CreateLoyaltyAccount',
      description:
        'Creates a loyalty account. To create a loyalty account, you must provide the `program_id` and a `mapping` with the `phone_number` of the buyer.',
      successDescription: 'Success',
    })
    .input(CreateLoyaltyAccountRequestSchema)
    .output(CreateLoyaltyAccountResponseSchema),
  postV2LoyaltyAccountsSearch: oc
    .route({
      method: 'POST',
      path: '/v2/loyalty/accounts/search',
      tags: ['Loyalty'],
      summary: 'SearchLoyaltyAccounts',
      description:
        'Searches for loyalty accounts in a loyalty program.  \n\nYou can search for a loyalty account using the phone number or customer ID associated with the account. To return all loyalty accounts, specify an empty `query` object or omit it entirely.  \n\nSearch results are sorted by `created_at` in ascending order.',
      successDescription: 'Success',
    })
    .input(SearchLoyaltyAccountsRequestSchema)
    .output(SearchLoyaltyAccountsResponseSchema),
  getV2LoyaltyAccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/v2/loyalty/accounts/{account_id}',
      tags: ['Loyalty'],
      summary: 'RetrieveLoyaltyAccount',
      description: 'Retrieves a loyalty account.',
      successDescription: 'Success',
    })
    .input(v.object({ account_id: v.string() }))
    .output(RetrieveLoyaltyAccountResponseSchema),
  postV2LoyaltyAccountsAccountIdAccumulate: oc
    .route({
      method: 'POST',
      path: '/v2/loyalty/accounts/{account_id}/accumulate',
      tags: ['Loyalty'],
      summary: 'AccumulateLoyaltyPoints',
      description:
        "Adds points to a loyalty account.\n\n- If you are using the Orders API to manage orders, you only provide the `order_id`. \nThe endpoint reads the order to compute points to add to the buyer's account.\n- If you are not using the Orders API to manage orders, \nyou first perform a client-side computation to compute the points.  \nFor spend-based and visit-based programs, you can first call \n[CalculateLoyaltyPoints](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/calculate-loyalty-points) to compute the points  \nthat you provide to this endpoint. \n\n__Note:__ The country of the seller's Square account determines whether tax is included in the purchase amount when accruing points for spend-based and visit-based programs. \nFor more information, see [Availability of Square Loyalty](https://developer.squareup.com/docs/loyalty-api/overview#loyalty-market-availability).",
      successDescription: 'Success',
    })
    .input(
      v.object({
        account_id: v.string(),
        accumulate_points: LoyaltyEventAccumulatePointsSchema,
        idempotency_key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'A unique string that identifies the `AccumulateLoyaltyPoints` request. \nKeys can be any valid string but must be unique for every request.',
          ),
        ),
        location_id: v.pipe(
          v.string(),
          v.description(
            'The [location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location) where the purchase was made.',
          ),
        ),
      }),
    )
    .output(AccumulateLoyaltyPointsResponseSchema),
  postV2LoyaltyAccountsAccountIdAdjust: oc
    .route({
      method: 'POST',
      path: '/v2/loyalty/accounts/{account_id}/adjust',
      tags: ['Loyalty'],
      summary: 'AdjustLoyaltyPoints',
      description:
        "Adds points to or subtracts points from a buyer's account. \n\nUse this endpoint only when you need to manually adjust points. Otherwise, in your application flow, you call \n[AccumulateLoyaltyPoints](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/accumulate-loyalty-points) \nto add points when a buyer pays for the purchase.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        account_id: v.string(),
        adjust_points: LoyaltyEventAdjustPointsSchema,
        idempotency_key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'A unique string that identifies this `AdjustLoyaltyPoints` request. \nKeys can be any valid string, but must be unique for every request.',
          ),
        ),
      }),
    )
    .output(AdjustLoyaltyPointsResponseSchema),
  postV2LoyaltyEventsSearch: oc
    .route({
      method: 'POST',
      path: '/v2/loyalty/events/search',
      tags: ['Loyalty'],
      summary: 'SearchLoyaltyEvents',
      description:
        "Searches for loyalty events.\n\nA Square loyalty program maintains a ledger of events that occur during the lifetime of a \nbuyer's loyalty account. Each change in the point balance \n(for example, points earned, points redeemed, and points expired) is \nrecorded in the ledger. Using this endpoint, you can search the ledger for events.\n\nSearch results are sorted by `created_at` in descending order.",
      successDescription: 'Success',
    })
    .input(SearchLoyaltyEventsRequestSchema)
    .output(SearchLoyaltyEventsResponseSchema),
  getV2LoyaltyPrograms: oc
    .route({
      method: 'GET',
      path: '/v2/loyalty/programs',
      tags: ['Loyalty'],
      summary: 'ListLoyaltyPrograms',
      description:
        "Returns a list of loyalty programs in the seller's account.\nLoyalty programs define how buyers can earn points and redeem points for rewards. Square sellers can have only one loyalty program, which is created and managed from the Seller Dashboard. For more information, see [Loyalty Program Overview](https://developer.squareup.com/docs/loyalty/overview).\n\n\nReplaced with [RetrieveLoyaltyProgram](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/retrieve-loyalty-program) when used with the keyword `main`.",
      successDescription: 'Success',
    })
    .output(ListLoyaltyProgramsResponseSchema),
  getV2LoyaltyProgramsProgramId: oc
    .route({
      method: 'GET',
      path: '/v2/loyalty/programs/{program_id}',
      tags: ['Loyalty'],
      summary: 'RetrieveLoyaltyProgram',
      description:
        "Retrieves the loyalty program in a seller's account, specified by the program ID or the keyword `main`. \n\nLoyalty programs define how buyers can earn points and redeem points for rewards. Square sellers can have only one loyalty program, which is created and managed from the Seller Dashboard. For more information, see [Loyalty Program Overview](https://developer.squareup.com/docs/loyalty/overview).",
      successDescription: 'Success',
    })
    .input(v.object({ program_id: v.string() }))
    .output(RetrieveLoyaltyProgramResponseSchema),
  postV2LoyaltyProgramsProgramIdCalculate: oc
    .route({
      method: 'POST',
      path: '/v2/loyalty/programs/{program_id}/calculate',
      tags: ['Loyalty'],
      summary: 'CalculateLoyaltyPoints',
      description:
        "Calculates the points a purchase earns.\n\n- If you are using the Orders API to manage orders, you provide `order_id` in the request. The \nendpoint calculates the points by reading the order.\n- If you are not using the Orders API to manage orders, you provide the purchase amount in \nthe request for the endpoint to calculate the points.\n\nAn application might call this endpoint to show the points that a buyer can earn with the \nspecific purchase.\n\n__Note:__ The country of the seller's Square account determines whether tax is included in the purchase amount when accruing points for spend-based and visit-based programs. \nFor more information, see [Availability of Square Loyalty](https://developer.squareup.com/docs/loyalty-api/overview#loyalty-market-availability).",
      successDescription: 'Success',
    })
    .input(
      v.object({
        program_id: v.string(),
        order_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) ID for which to calculate the points.\nSpecify this field if your application uses the Orders API to process orders.\nOtherwise, specify the `transaction_amount_money`.',
            ),
          ),
        ),
        transaction_amount_money: v.optional(MoneySchema),
      }),
    )
    .output(CalculateLoyaltyPointsResponseSchema),
  postV2LoyaltyRewards: oc
    .route({
      method: 'POST',
      path: '/v2/loyalty/rewards',
      tags: ['Loyalty'],
      summary: 'CreateLoyaltyReward',
      description:
        'Creates a loyalty reward. In the process, the endpoint does following:\n\n- Uses the `reward_tier_id` in the request to determine the number of points \nto lock for this reward. \n- If the request includes `order_id`, it adds the reward and related discount to the order. \n\nAfter a reward is created, the points are locked and \nnot available for the buyer to redeem another reward.',
      successDescription: 'Success',
    })
    .input(CreateLoyaltyRewardRequestSchema)
    .output(CreateLoyaltyRewardResponseSchema),
  postV2LoyaltyRewardsSearch: oc
    .route({
      method: 'POST',
      path: '/v2/loyalty/rewards/search',
      tags: ['Loyalty'],
      summary: 'SearchLoyaltyRewards',
      description:
        'Searches for loyalty rewards in a loyalty account. \n\nIn the current implementation, the endpoint supports search by the reward `status`.\n\nIf you know a reward ID, use the \n[RetrieveLoyaltyReward](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/retrieve-loyalty-reward) endpoint.\n\nSearch results are sorted by `updated_at` in descending order.',
      successDescription: 'Success',
    })
    .input(SearchLoyaltyRewardsRequestSchema)
    .output(SearchLoyaltyRewardsResponseSchema),
  getV2LoyaltyRewardsRewardId: oc
    .route({
      method: 'GET',
      path: '/v2/loyalty/rewards/{reward_id}',
      tags: ['Loyalty'],
      summary: 'RetrieveLoyaltyReward',
      description: 'Retrieves a loyalty reward.',
      successDescription: 'Success',
    })
    .input(v.object({ reward_id: v.string() }))
    .output(RetrieveLoyaltyRewardResponseSchema),
  deleteV2LoyaltyRewardsRewardId: oc
    .route({
      method: 'DELETE',
      path: '/v2/loyalty/rewards/{reward_id}',
      tags: ['Loyalty'],
      summary: 'DeleteLoyaltyReward',
      description:
        'Deletes a loyalty reward by doing the following:\n\n- Returns the loyalty points back to the loyalty account.\n- If an order ID was specified when the reward was created \n(see [CreateLoyaltyReward](https://developer.squareup.com/reference/square_2021-08-18/loyalty-api/create-loyalty-reward)), \nit updates the order by removing the reward and related \ndiscounts.\n\nYou cannot delete a reward that has reached the terminal state (REDEEMED).',
      successDescription: 'Success',
    })
    .input(v.object({ reward_id: v.string() }))
    .output(DeleteLoyaltyRewardResponseSchema),
  postV2LoyaltyRewardsRewardIdRedeem: oc
    .route({
      method: 'POST',
      path: '/v2/loyalty/rewards/{reward_id}/redeem',
      tags: ['Loyalty'],
      summary: 'RedeemLoyaltyReward',
      description:
        'Redeems a loyalty reward.\n\nThe endpoint sets the reward to the `REDEEMED` terminal state. \n\nIf you are using your own order processing system (not using the \nOrders API), you call this endpoint after the buyer paid for the \npurchase.\n\nAfter the reward reaches the terminal state, it cannot be deleted. \nIn other words, points used for the reward cannot be returned \nto the account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        reward_id: v.string(),
        idempotency_key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'A unique string that identifies this `RedeemLoyaltyReward` request. \nKeys can be any valid string, but must be unique for every request.',
          ),
        ),
        location_id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The ID of the [location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location) where the reward is redeemed.',
          ),
        ),
      }),
    )
    .output(RedeemLoyaltyRewardResponseSchema),
  getV2Merchants: oc
    .route({
      method: 'GET',
      path: '/v2/merchants',
      tags: ['Merchants'],
      summary: 'ListMerchants',
      description:
        "Returns `Merchant` information for a given access token.\n\nIf you don't know a `Merchant` ID, you can use this endpoint to retrieve the merchant ID for an access token.\nYou can specify your personal access token to get your own merchant information or specify an OAuth token\nto get the information for the  merchant that granted you access.\n\nIf you know the merchant ID, you can also use the [RetrieveMerchant](https://developer.squareup.com/reference/square_2021-08-18/merchants-api/retrieve-merchant)\nendpoint to get the merchant information.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListMerchantsResponseSchema),
  getV2MerchantsMerchantId: oc
    .route({
      method: 'GET',
      path: '/v2/merchants/{merchant_id}',
      tags: ['Merchants'],
      summary: 'RetrieveMerchant',
      description: 'Retrieve a `Merchant` object for the given `merchant_id`.',
      successDescription: 'Success',
    })
    .input(v.object({ merchant_id: v.string() }))
    .output(RetrieveMerchantResponseSchema),
  postV2Orders: oc
    .route({
      method: 'POST',
      path: '/v2/orders',
      tags: ['Orders'],
      summary: 'CreateOrder',
      description:
        'Creates a new [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) that can include information about products for\npurchase and settings to apply to the purchase.\n\nTo pay for a created order, see \n[Pay for Orders](https://developer.squareup.com/docs/orders-api/pay-for-orders).\n\nYou can modify open orders using the [UpdateOrder](https://developer.squareup.com/reference/square_2021-08-18/orders-api/update-order) endpoint.',
      successDescription: 'Success',
    })
    .input(CreateOrderRequestSchema)
    .output(CreateOrderResponseSchema),
  postV2OrdersBatchRetrieve: oc
    .route({
      method: 'POST',
      path: '/v2/orders/batch-retrieve',
      tags: ['Orders'],
      summary: 'BatchRetrieveOrders',
      description:
        'Retrieves a set of [orders](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) by their IDs.\n\nIf a given order ID does not exist, the ID is ignored instead of generating an error.',
      successDescription: 'Success',
    })
    .input(BatchRetrieveOrdersRequestSchema)
    .output(BatchRetrieveOrdersResponseSchema),
  postV2OrdersCalculate: oc
    .route({
      method: 'POST',
      path: '/v2/orders/calculate',
      tags: ['Orders'],
      summary: 'CalculateOrder',
      description: 'Enables applications to preview order pricing without creating an order.',
      successDescription: 'Success',
    })
    .input(CalculateOrderRequestSchema)
    .output(CalculateOrderResponseSchema),
  postV2OrdersSearch: oc
    .route({
      method: 'POST',
      path: '/v2/orders/search',
      tags: ['Orders'],
      summary: 'SearchOrders',
      description:
        'Search all orders for one or more locations. Orders include all sales,\nreturns, and exchanges regardless of how or when they entered the Square\necosystem (such as Point of Sale, Invoices, and Connect APIs).\n\n`SearchOrders` requests need to specify which locations to search and define a\n[SearchOrdersQuery](https://developer.squareup.com/reference/square_2021-08-18/objects/SearchOrdersQuery) object that controls\nhow to sort or filter the results. Your `SearchOrdersQuery` can:\n\n  Set filter criteria.\n  Set the sort order.\n  Determine whether to return results as complete `Order` objects or as\n[OrderEntry](https://developer.squareup.com/reference/square_2021-08-18/objects/OrderEntry) objects.\n\nNote that details for orders processed with Square Point of Sale while in\noffline mode might not be transmitted to Square for up to 72 hours. Offline\norders have a `created_at` value that reflects the time the order was created,\nnot the time it was subsequently transmitted to Square.',
      successDescription: 'Success',
    })
    .input(SearchOrdersRequestSchema)
    .output(SearchOrdersResponseSchema),
  getV2OrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v2/orders/{order_id}',
      tags: ['Orders'],
      summary: 'RetrieveOrder',
      description:
        'Retrieves an [Order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) by ID.',
      successDescription: 'Success',
    })
    .input(v.object({ order_id: v.string() }))
    .output(RetrieveOrderResponseSchema),
  putV2OrdersOrderId: oc
    .route({
      method: 'PUT',
      path: '/v2/orders/{order_id}',
      tags: ['Orders'],
      summary: 'UpdateOrder',
      description:
        'Updates an open [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) by adding, replacing, or deleting\nfields. Orders with a `COMPLETED` or `CANCELED` state cannot be updated.\n\nAn `UpdateOrder` request requires the following:\n\n- The `order_id` in the endpoint path, identifying the order to update.\n- The latest `version` of the order to update.\n- The [sparse order](https://developer.squareup.com/docs/orders-api/manage-orders#sparse-order-objects)\ncontaining only the fields to update and the version to which the update is\nbeing applied.\n- If deleting fields, the [dot notation paths](https://developer.squareup.com/docs/orders-api/manage-orders#on-dot-notation)\nidentifying the fields to clear.\n\nTo pay for an order, see \n[Pay for Orders](https://developer.squareup.com/docs/orders-api/pay-for-orders).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        order_id: v.string(),
        fields_to_clear: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The [dot notation paths](https://developer.squareup.com/docs/orders-api/manage-orders#on-dot-notation)\nfields to clear. For example, `line_items[uid].note`.\nFor more information, see [Deleting fields](https://developer.squareup.com/docs/orders-api/manage-orders#delete-fields).',
            ),
          ),
        ),
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(192)),
            v.description(
              'A value you specify that uniquely identifies this update request.\n\nIf you are unsure whether a particular update was applied to an order successfully,\nyou can reattempt it with the same idempotency key without\nworrying about creating duplicate updates to the order.\nThe latest order version is returned.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/basics/api101/idempotency).',
            ),
          ),
        ),
        order: v.optional(OrderSchema),
      }),
    )
    .output(UpdateOrderResponseSchema),
  postV2OrdersOrderIdPay: oc
    .route({
      method: 'POST',
      path: '/v2/orders/{order_id}/pay',
      tags: ['Orders'],
      summary: 'PayOrder',
      description:
        'Pay for an [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) using one or more approved [payments](https://developer.squareup.com/reference/square_2021-08-18/objects/Payment)\nor settle an order with a total of `0`.\n\nThe total of the `payment_ids` listed in the request must be equal to the order\ntotal. Orders with a total amount of `0` can be marked as paid by specifying an empty\narray of `payment_ids` in the request.\n\nTo be used with `PayOrder`, a payment must:\n\n- Reference the order by specifying the `order_id` when [creating the payment](https://developer.squareup.com/reference/square_2021-08-18/payments-api/create-payment).\nAny approved payments that reference the same `order_id` not specified in the\n`payment_ids` is canceled.\n- Be approved with [delayed capture](https://developer.squareup.com/docs/payments-api/take-payments#delayed-capture).\nUsing a delayed capture payment with `PayOrder` completes the approved payment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        order_id: v.string(),
        idempotency_key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(192)),
          v.description(
            'A value you specify that uniquely identifies this request among requests you have sent. If\nyou are unsure whether a particular payment request was completed successfully, you can reattempt\nit with the same idempotency key without worrying about duplicate payments.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          ),
        ),
        order_version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The version of the order being paid. If not supplied, the latest version will be paid.',
            ),
          ),
        ),
        payment_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The IDs of the [payments](https://developer.squareup.com/reference/square_2021-08-18/objects/Payment) to collect.\nThe payment total must match the order total.',
            ),
          ),
        ),
      }),
    )
    .output(PayOrderResponseSchema),
  getV2Payments: oc
    .route({
      method: 'GET',
      path: '/v2/payments',
      tags: ['Payments'],
      summary: 'ListPayments',
      description:
        'Retrieves a list of payments taken by the account making the request.\n\nResults are eventually consistent, and new payments or changes to payments might take several\nseconds to appear.\n\nThe maximum results per page is 100.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        cursor: v.optional(v.string()),
        location_id: v.optional(v.string()),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        last_4: v.optional(v.string()),
        card_brand: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListPaymentsResponseSchema),
  postV2Payments: oc
    .route({
      method: 'POST',
      path: '/v2/payments',
      tags: ['Payments'],
      summary: 'CreatePayment',
      description:
        'Creates a payment using the provided source. You can use this endpoint \nto charge a card (credit/debit card or    \nSquare gift card) or record a payment that the seller received outside of Square \n(cash payment from a buyer or a payment that an external entity \nprocessed on behalf of the seller).\n\nThe endpoint creates a \n`Payment` object and returns it in the response.',
      successDescription: 'Success',
    })
    .input(CreatePaymentRequestSchema)
    .output(CreatePaymentResponseSchema),
  postV2PaymentsCancel: oc
    .route({
      method: 'POST',
      path: '/v2/payments/cancel',
      tags: ['Payments'],
      summary: 'CancelPaymentByIdempotencyKey',
      description:
        'Cancels (voids) a payment identified by the idempotency key that is specified in the\nrequest.\n\nUse this method when the status of a `CreatePayment` request is unknown (for example, after you send a\n`CreatePayment` request, a network error occurs and you do not get a response). In this case, you can\ndirect Square to cancel the payment using this endpoint. In the request, you provide the same\nidempotency key that you provided in your `CreatePayment` request that you want to cancel. After\ncanceling the payment, you can submit your `CreatePayment` request again.\n\nNote that if no payment with the specified idempotency key is found, no action is taken and the endpoint\nreturns successfully.',
      successDescription: 'Success',
    })
    .input(CancelPaymentByIdempotencyKeyRequestSchema)
    .output(CancelPaymentByIdempotencyKeyResponseSchema),
  getV2PaymentsPaymentId: oc
    .route({
      method: 'GET',
      path: '/v2/payments/{payment_id}',
      tags: ['Payments'],
      summary: 'GetPayment',
      description: 'Retrieves details for a specific payment.',
      successDescription: 'Success',
    })
    .input(v.object({ payment_id: v.string() }))
    .output(GetPaymentResponseSchema),
  putV2PaymentsPaymentId: oc
    .route({
      method: 'PUT',
      path: '/v2/payments/{payment_id}',
      tags: ['Payments'],
      summary: 'UpdatePayment',
      description:
        'Updates a payment with the APPROVED status.\nYou can update the `amount_money` and `tip_money` using this endpoint.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        payment_id: v.string(),
        idempotency_key: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
          v.description(
            'A unique string that identifies this `UpdatePayment` request. Keys can be any valid string\nbut must be unique for every `UpdatePayment` request.\n\nThe maximum is 45 characters.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/basics/api101/idempotency).',
          ),
        ),
        payment: v.optional(PaymentSchema),
      }),
    )
    .output(UpdatePaymentResponseSchema),
  postV2PaymentsPaymentIdCancel: oc
    .route({
      method: 'POST',
      path: '/v2/payments/{payment_id}/cancel',
      tags: ['Payments'],
      summary: 'CancelPayment',
      description:
        'Cancels (voids) a payment. You can use this endpoint to cancel a payment with \nthe APPROVED `status`.',
      successDescription: 'Success',
    })
    .input(v.object({ payment_id: v.string() }))
    .output(CancelPaymentResponseSchema),
  postV2PaymentsPaymentIdComplete: oc
    .route({
      method: 'POST',
      path: '/v2/payments/{payment_id}/complete',
      tags: ['Payments'],
      summary: 'CompletePayment',
      description:
        'Completes (captures) a payment.\nBy default, payments are set to complete immediately after they are created.\n\nYou can use this endpoint to complete a payment with the APPROVED `status`.',
      successDescription: 'Success',
    })
    .input(v.object({ payment_id: v.string() }))
    .output(CompletePaymentResponseSchema),
  getV2Refunds: oc
    .route({
      method: 'GET',
      path: '/v2/refunds',
      tags: ['Refunds'],
      summary: 'ListPaymentRefunds',
      description:
        'Retrieves a list of refunds for the account making the request.\n\nResults are eventually consistent, and new refunds or changes to refunds might take several\nseconds to appear.\n\nThe maximum results per page is 100.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        cursor: v.optional(v.string()),
        location_id: v.optional(v.string()),
        status: v.optional(v.string()),
        source_type: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListPaymentRefundsResponseSchema),
  postV2Refunds: oc
    .route({
      method: 'POST',
      path: '/v2/refunds',
      tags: ['Refunds'],
      summary: 'RefundPayment',
      description:
        'Refunds a payment. You can refund the entire payment amount or a\nportion of it. You can use this endpoint to refund a card payment or record a \nrefund of a cash or external payment. For more information, see\n[Refund Payment](https://developer.squareup.com/docs/payments-api/refund-payments).',
      successDescription: 'Success',
    })
    .input(RefundPaymentRequestSchema)
    .output(RefundPaymentResponseSchema),
  getV2RefundsRefundId: oc
    .route({
      method: 'GET',
      path: '/v2/refunds/{refund_id}',
      tags: ['Refunds'],
      summary: 'GetPaymentRefund',
      description: 'Retrieves a specific refund using the `refund_id`.',
      successDescription: 'Success',
    })
    .input(v.object({ refund_id: v.string() }))
    .output(GetPaymentRefundResponseSchema),
  getV2Sites: oc
    .route({
      method: 'GET',
      path: '/v2/sites',
      tags: ['Sites'],
      summary: 'ListSites',
      description:
        'Lists the Square Online sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      successDescription: 'Success',
    })
    .output(ListSitesResponseSchema),
  getV2SitesSiteIdSnippet: oc
    .route({
      method: 'GET',
      path: '/v2/sites/{site_id}/snippet',
      tags: ['Snippets'],
      summary: 'RetrieveSnippet',
      description:
        'Retrieves your snippet from a Square Online site. A site can contain snippets from multiple snippet applications, but you can retrieve only the snippet that was added by your application.\n\nYou can call [ListSites](https://developer.squareup.com/reference/square_2021-08-18/sites-api/list-sites) to get the IDs of the sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      successDescription: 'Success',
    })
    .input(v.object({ site_id: v.string() }))
    .output(RetrieveSnippetResponseSchema),
  postV2SitesSiteIdSnippet: oc
    .route({
      method: 'POST',
      path: '/v2/sites/{site_id}/snippet',
      tags: ['Snippets'],
      summary: 'UpsertSnippet',
      description:
        'Adds a snippet to a Square Online site or updates the existing snippet on the site. \nThe snippet code is appended to the end of the `head` element on every page of the site, except checkout pages. A snippet application can add one snippet to a given site. \n\nYou can call [ListSites](https://developer.squareup.com/reference/square_2021-08-18/sites-api/list-sites) to get the IDs of the sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      successDescription: 'Success',
    })
    .input(v.object({ site_id: v.string(), snippet: SnippetSchema }))
    .output(UpsertSnippetResponseSchema),
  deleteV2SitesSiteIdSnippet: oc
    .route({
      method: 'DELETE',
      path: '/v2/sites/{site_id}/snippet',
      tags: ['Snippets'],
      summary: 'DeleteSnippet',
      description:
        'Removes your snippet from a Square Online site.\n\nYou can call [ListSites](https://developer.squareup.com/reference/square_2021-08-18/sites-api/list-sites) to get the IDs of the sites that belong to a seller.\n\n\n__Note:__ Square Online APIs are publicly available as part of an early access program. For more information, see [Early access program for Square Online APIs](https://developer.squareup.com/docs/online-api#early-access-program-for-square-online-apis).',
      successDescription: 'Success',
    })
    .input(v.object({ site_id: v.string() }))
    .output(DeleteSnippetResponseSchema),
  postV2Subscriptions: oc
    .route({
      method: 'POST',
      path: '/v2/subscriptions',
      tags: ['Subscriptions'],
      summary: 'CreateSubscription',
      description:
        "Creates a subscription for a customer to a subscription plan.\n\nIf you provide a card on file in the request, Square charges the card for\nthe subscription. Otherwise, Square bills an invoice to the customer's email\naddress. The subscription starts immediately, unless the request includes\nthe optional `start_date`. Each individual subscription is associated with a particular location.",
      successDescription: 'Success',
    })
    .input(CreateSubscriptionRequestSchema)
    .output(CreateSubscriptionResponseSchema),
  postV2SubscriptionsSearch: oc
    .route({
      method: 'POST',
      path: '/v2/subscriptions/search',
      tags: ['Subscriptions'],
      summary: 'SearchSubscriptions',
      description:
        'Searches for subscriptions.\nResults are ordered chronologically by subscription creation date. If\nthe request specifies more than one location ID,\nthe endpoint orders the result\nby location ID, and then by creation date within each location. If no locations are given\nin the query, all locations are searched.\n\nYou can also optionally specify `customer_ids` to search by customer.\nIf left unset, all customers\nassociated with the specified locations are returned.\nIf the request specifies customer IDs, the endpoint orders results\nfirst by location, within location by customer ID, and within\ncustomer by subscription creation date.\n\nFor more information, see\n[Retrieve subscriptions](https://developer.squareup.com/docs/subscriptions-api/overview#retrieve-subscriptions).',
      successDescription: 'Success',
    })
    .input(SearchSubscriptionsRequestSchema)
    .output(SearchSubscriptionsResponseSchema),
  getV2SubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/v2/subscriptions/{subscription_id}',
      tags: ['Subscriptions'],
      summary: 'RetrieveSubscription',
      description: 'Retrieves a subscription.',
      successDescription: 'Success',
    })
    .input(v.object({ subscription_id: v.string() }))
    .output(RetrieveSubscriptionResponseSchema),
  putV2SubscriptionsSubscriptionId: oc
    .route({
      method: 'PUT',
      path: '/v2/subscriptions/{subscription_id}',
      tags: ['Subscriptions'],
      summary: 'UpdateSubscription',
      description:
        'Updates a subscription. You can set, modify, and clear the\n`subscription` field values.',
      successDescription: 'Success',
    })
    .input(v.object({ subscription_id: v.string(), subscription: v.optional(SubscriptionSchema) }))
    .output(UpdateSubscriptionResponseSchema),
  postV2SubscriptionsSubscriptionIdCancel: oc
    .route({
      method: 'POST',
      path: '/v2/subscriptions/{subscription_id}/cancel',
      tags: ['Subscriptions'],
      summary: 'CancelSubscription',
      description:
        'Sets the `canceled_date` field to the end of the active billing period.\nAfter this date, the status changes from ACTIVE to CANCELED.',
      successDescription: 'Success',
    })
    .input(v.object({ subscription_id: v.string() }))
    .output(CancelSubscriptionResponseSchema),
  getV2SubscriptionsSubscriptionIdEvents: oc
    .route({
      method: 'GET',
      path: '/v2/subscriptions/{subscription_id}/events',
      tags: ['Subscriptions'],
      summary: 'ListSubscriptionEvents',
      description:
        'Lists all events for a specific subscription.\nIn the current implementation, only `START_SUBSCRIPTION` and `STOP_SUBSCRIPTION` (when the subscription was canceled) events are returned.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        subscription_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ListSubscriptionEventsResponseSchema),
  postV2SubscriptionsSubscriptionIdResume: oc
    .route({
      method: 'POST',
      path: '/v2/subscriptions/{subscription_id}/resume',
      tags: ['Subscriptions'],
      summary: 'ResumeSubscription',
      description: 'Resumes a deactivated subscription.',
      successDescription: 'Success',
    })
    .input(v.object({ subscription_id: v.string() }))
    .output(ResumeSubscriptionResponseSchema),
  postV2TeamMembers: oc
    .route({
      method: 'POST',
      path: '/v2/team-members',
      tags: ['Team'],
      summary: 'CreateTeamMember',
      description:
        'Creates a single `TeamMember` object. The `TeamMember` object is returned on successful creates.\nYou must provide the following values in your request to this endpoint:\n- `given_name`\n- `family_name`\n\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#createteammember).',
      successDescription: 'Success',
    })
    .input(CreateTeamMemberRequestSchema)
    .output(CreateTeamMemberResponseSchema),
  postV2TeamMembersBulkCreate: oc
    .route({
      method: 'POST',
      path: '/v2/team-members/bulk-create',
      tags: ['Team'],
      summary: 'BulkCreateTeamMembers',
      description:
        'Creates multiple `TeamMember` objects. The created `TeamMember` objects are returned on successful creates.\nThis process is non-transactional and processes as much of the request as possible. If one of the creates in\nthe request cannot be successfully processed, the request is not marked as failed, but the body of the response\ncontains explicit error information for the failed create.\n\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#bulk-create-team-members).',
      successDescription: 'Success',
    })
    .input(BulkCreateTeamMembersRequestSchema)
    .output(BulkCreateTeamMembersResponseSchema),
  postV2TeamMembersBulkUpdate: oc
    .route({
      method: 'POST',
      path: '/v2/team-members/bulk-update',
      tags: ['Team'],
      summary: 'BulkUpdateTeamMembers',
      description:
        'Updates multiple `TeamMember` objects. The updated `TeamMember` objects are returned on successful updates.\nThis process is non-transactional and processes as much of the request as possible. If one of the updates in\nthe request cannot be successfully processed, the request is not marked as failed, but the body of the response\ncontains explicit error information for the failed update.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#bulk-update-team-members).',
      successDescription: 'Success',
    })
    .input(BulkUpdateTeamMembersRequestSchema)
    .output(BulkUpdateTeamMembersResponseSchema),
  postV2TeamMembersSearch: oc
    .route({
      method: 'POST',
      path: '/v2/team-members/search',
      tags: ['Team'],
      summary: 'SearchTeamMembers',
      description:
        'Returns a paginated list of `TeamMember` objects for a business.\nThe list can be filtered by the following:\n- location IDs\n- `status`',
      successDescription: 'Success',
    })
    .input(SearchTeamMembersRequestSchema)
    .output(SearchTeamMembersResponseSchema),
  getV2TeamMembersTeamMemberId: oc
    .route({
      method: 'GET',
      path: '/v2/team-members/{team_member_id}',
      tags: ['Team'],
      summary: 'RetrieveTeamMember',
      description:
        'Retrieves a `TeamMember` object for the given `TeamMember.id`.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#retrieve-a-team-member).',
      successDescription: 'Success',
    })
    .input(v.object({ team_member_id: v.string() }))
    .output(RetrieveTeamMemberResponseSchema),
  putV2TeamMembersTeamMemberId: oc
    .route({
      method: 'PUT',
      path: '/v2/team-members/{team_member_id}',
      tags: ['Team'],
      summary: 'UpdateTeamMember',
      description:
        'Updates a single `TeamMember` object. The `TeamMember` object is returned on successful updates.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#update-a-team-member).',
      successDescription: 'Success',
    })
    .input(v.object({ team_member_id: v.string(), team_member: v.optional(TeamMemberSchema) }))
    .output(UpdateTeamMemberResponseSchema),
  getV2TeamMembersTeamMemberIdWageSetting: oc
    .route({
      method: 'GET',
      path: '/v2/team-members/{team_member_id}/wage-setting',
      tags: ['Team'],
      summary: 'RetrieveWageSetting',
      description:
        'Retrieves a `WageSetting` object for a team member specified\nby `TeamMember.id`.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#retrievewagesetting).',
      successDescription: 'Success',
    })
    .input(v.object({ team_member_id: v.string() }))
    .output(RetrieveWageSettingResponseSchema),
  putV2TeamMembersTeamMemberIdWageSetting: oc
    .route({
      method: 'PUT',
      path: '/v2/team-members/{team_member_id}/wage-setting',
      tags: ['Team'],
      summary: 'UpdateWageSetting',
      description:
        'Creates or updates a `WageSetting` object. The object is created if a\n`WageSetting` with the specified `team_member_id` does not exist. Otherwise,\nit fully replaces the `WageSetting` object for the team member.\nThe `WageSetting` is returned on a successful update.\nLearn about [Troubleshooting the Team API](https://developer.squareup.com/docs/team/troubleshooting#create-or-update-a-wage-setting).',
      successDescription: 'Success',
    })
    .input(v.object({ team_member_id: v.string(), wage_setting: WageSettingSchema }))
    .output(UpdateWageSettingResponseSchema),
  postV2TerminalsCheckouts: oc
    .route({
      method: 'POST',
      path: '/v2/terminals/checkouts',
      tags: ['Terminal'],
      summary: 'CreateTerminalCheckout',
      description:
        'Creates a Terminal checkout request and sends it to the specified device to take a payment\nfor the requested amount.',
      successDescription: 'Success',
    })
    .input(CreateTerminalCheckoutRequestSchema)
    .output(CreateTerminalCheckoutResponseSchema),
  postV2TerminalsCheckoutsSearch: oc
    .route({
      method: 'POST',
      path: '/v2/terminals/checkouts/search',
      tags: ['Terminal'],
      summary: 'SearchTerminalCheckouts',
      description:
        'Retrieves a filtered list of Terminal checkout requests created by the account making the request.',
      successDescription: 'Success',
    })
    .input(SearchTerminalCheckoutsRequestSchema)
    .output(SearchTerminalCheckoutsResponseSchema),
  getV2TerminalsCheckoutsCheckoutId: oc
    .route({
      method: 'GET',
      path: '/v2/terminals/checkouts/{checkout_id}',
      tags: ['Terminal'],
      summary: 'GetTerminalCheckout',
      description: 'Retrieves a Terminal checkout request by `checkout_id`.',
      successDescription: 'Success',
    })
    .input(v.object({ checkout_id: v.string() }))
    .output(GetTerminalCheckoutResponseSchema),
  postV2TerminalsCheckoutsCheckoutIdCancel: oc
    .route({
      method: 'POST',
      path: '/v2/terminals/checkouts/{checkout_id}/cancel',
      tags: ['Terminal'],
      summary: 'CancelTerminalCheckout',
      description: 'Cancels a Terminal checkout request if the status of the request permits it.',
      successDescription: 'Success',
    })
    .input(v.object({ checkout_id: v.string() }))
    .output(CancelTerminalCheckoutResponseSchema),
  postV2TerminalsRefunds: oc
    .route({
      method: 'POST',
      path: '/v2/terminals/refunds',
      tags: ['Terminal'],
      summary: 'CreateTerminalRefund',
      description: 'Creates a request to refund an Interac payment completed on a Square Terminal.',
      successDescription: 'Success',
    })
    .input(CreateTerminalRefundRequestSchema)
    .output(CreateTerminalRefundResponseSchema),
  postV2TerminalsRefundsSearch: oc
    .route({
      method: 'POST',
      path: '/v2/terminals/refunds/search',
      tags: ['Terminal'],
      summary: 'SearchTerminalRefunds',
      description:
        'Retrieves a filtered list of Interac Terminal refund requests created by the seller making the request.',
      successDescription: 'Success',
    })
    .input(SearchTerminalRefundsRequestSchema)
    .output(SearchTerminalRefundsResponseSchema),
  getV2TerminalsRefundsTerminalRefundId: oc
    .route({
      method: 'GET',
      path: '/v2/terminals/refunds/{terminal_refund_id}',
      tags: ['Terminal'],
      summary: 'GetTerminalRefund',
      description: 'Retrieves an Interac Terminal refund object by ID.',
      successDescription: 'Success',
    })
    .input(v.object({ terminal_refund_id: v.string() }))
    .output(GetTerminalRefundResponseSchema),
  postV2TerminalsRefundsTerminalRefundIdCancel: oc
    .route({
      method: 'POST',
      path: '/v2/terminals/refunds/{terminal_refund_id}/cancel',
      tags: ['Terminal'],
      summary: 'CancelTerminalRefund',
      description:
        'Cancels an Interac Terminal refund request by refund request ID if the status of the request permits it.',
      successDescription: 'Success',
    })
    .input(v.object({ terminal_refund_id: v.string() }))
    .output(CancelTerminalRefundResponseSchema),
}
