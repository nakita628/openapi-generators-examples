import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
  VoidTransactionResponseSchema,
  WageSettingSchema,
  WorkweekConfigSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2ApplePayDomains: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BankAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          location_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBankAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BankAccountsByV1IdV1BankAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ v1_bank_account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBankAccountByV1IdResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BankAccountsBankAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bank_account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBankAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Bookings: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBookingRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBookingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsAvailabilitySearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchAvailabilityRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchAvailabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBusinessBookingProfile: t.procedure
    .output(Schema.toStandardSchemaV1(RetrieveBusinessBookingProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsTeamMemberBookingProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookable_only: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTeamMemberBookingProfilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsTeamMemberBookingProfilesTeamMemberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveTeamMemberBookingProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BookingsBookingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ booking_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveBookingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2BookingsBookingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          booking_id: Schema.String,
          booking: BookingSchema,
          idempotency_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'A unique key to make this request an idempotent operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateBookingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BookingsBookingIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          booking_id: Schema.String,
          booking_version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'The revision number for the booking used for optimistic concurrency.',
            }),
          ),
          idempotency_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'A unique key to make this request an idempotent operation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelBookingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Cards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          customer_id: Schema.optionalKey(Schema.String),
          include_disabled: Schema.optionalKey(Schema.Boolean),
          reference_id: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCardsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Cards: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCardRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CardsCardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ card_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveCardResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CardsCardIdDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ card_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DisableCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CashDrawersShifts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          sort_order: Schema.optionalKey(Schema.String),
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCashDrawerShiftsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CashDrawersShiftsShiftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, shift_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveCashDrawerShiftResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CashDrawersShiftsShiftIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          shift_id: Schema.String,
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCashDrawerShiftEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogBatchDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteCatalogObjectsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDeleteCatalogObjectsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogBatchRetrieve: t.procedure
    .input(Schema.toStandardSchemaV1(BatchRetrieveCatalogObjectsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchRetrieveCatalogObjectsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogBatchUpsert: t.procedure
    .input(Schema.toStandardSchemaV1(BatchUpsertCatalogObjectsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchUpsertCatalogObjectsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogInfo: t.procedure
    .output(Schema.toStandardSchemaV1(CatalogInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(Schema.String),
          catalog_version: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCatalogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogObject: t.procedure
    .input(Schema.toStandardSchemaV1(UpsertCatalogObjectRequestSchema))
    .output(Schema.toStandardSchemaV1(UpsertCatalogObjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CatalogObjectObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_id: Schema.String,
          include_related_objects: Schema.optionalKey(Schema.Boolean),
          catalog_version: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveCatalogObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CatalogObjectObjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ object_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteCatalogObjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchCatalogObjectsRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchCatalogObjectsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogSearchCatalogItems: t.procedure
    .input(Schema.toStandardSchemaV1(SearchCatalogItemsRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchCatalogItemsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogUpdateItemModifierLists: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateItemModifierListsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateItemModifierListsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CatalogUpdateItemTaxes: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateItemTaxesRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateItemTaxesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Customers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort_field: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCustomersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Customers: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCustomerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCustomerGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersGroups: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCustomerGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCustomerGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveCustomerGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_id: Schema.String, group: CustomerGroupSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCustomerGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteCustomerGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchCustomersRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchCustomersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCustomerSegmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersSegmentsSegmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ segment_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveCustomerSegmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomersCustomerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ customer_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveCustomerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String,
          address: Schema.optionalKey(AddressSchema),
          birthday: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The birthday associated with the customer profile, in RFC 3339 format. The year is optional. The timezone and time are not allowed.\nFor example, `0000-09-21T00:00:00-00:00` represents a birthday on September 21 and `1998-09-21T00:00:00-00:00` represents a birthday on September 21, 1998.\nYou can also specify this value in `YYYY-MM-DD` format.',
            }),
          ),
          company_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A business name associated with the customer profile.',
            }),
          ),
          email_address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address associated with the customer profile.',
            }),
          ),
          family_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The family name (that is, the last name) associated with the customer profile.',
            }),
          ),
          given_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The given name (that is, the first name) associated with the customer profile.',
            }),
          ),
          nickname: Schema.optionalKey(
            Schema.String.annotate({ description: 'A nickname for the customer profile.' }),
          ),
          note: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A custom note associated with the customer profile.',
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The 11-digit phone number associated with the customer profile.',
            }),
          ),
          reference_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional second ID used to associate the customer profile with an\nentity in another system.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The current version of the customer profile.\n\nAs a best practice, you should include this field to enable [optimistic concurrency](https://developer.squareup.com/docs/working-with-apis/optimistic-concurrency) control. For more information, see [Update a customer profile](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#update-a-customer-profile).',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String,
          version: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomersCustomerIdCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String,
          billing_address: Schema.optionalKey(AddressSchema),
          card_nonce: Schema.String.annotate({
            description:
              'A card nonce representing the credit card to link to the customer.\n\nCard nonces are generated by the Square payment form when customers enter\ntheir card information. For more information, see\n[Walkthrough: Integrate Square Payments in a Website](https://developer.squareup.com/docs/web-payments/take-card-payment).\n\n__NOTE:__ Card nonces generated by digital wallets (such as Apple Pay)\ncannot be used to create a customer card.',
          }),
          cardholder_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The full name printed on the credit card.' }),
          ),
          verification_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An identifying token generated by [Payments.verifyBuyer()](https://developer.squareup.com/reference/sdks/web/payments/objects/Payments#Payments.verifyBuyer).\nVerification tokens encapsulate customer device information and 3-D Secure\nchallenge results to indicate that Square has verified the buyer identity.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCustomerCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdCardsCardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: Schema.String, card_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteCustomerCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomersCustomerIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: Schema.String, group_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddGroupToCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomersCustomerIdGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customer_id: Schema.String, group_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveGroupFromCustomerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DevicesCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          product_type: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDeviceCodesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DevicesCodes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeviceCodeRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDeviceCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DevicesCodesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetDeviceCodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Disputes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          states: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDisputesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveDisputeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdAccept: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AcceptDisputeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdEvidence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dispute_id: Schema.String, cursor: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDisputeEvidenceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdEvidenceText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispute_id: Schema.String,
          evidence_text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({ description: 'The evidence string.' }),
          evidence_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of evidence you are uploading.' }),
          ),
          idempotency_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 45, {
              expected: 'a string of at most 45 characters',
            }),
          ).annotate({
            description:
              'The Unique ID. For more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDisputeEvidenceTextResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DisputesDisputeIdEvidenceEvidenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dispute_id: Schema.String, evidence_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveDisputeEvidenceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DisputesDisputeIdEvidenceEvidenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dispute_id: Schema.String, evidence_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDisputeEvidenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DisputesDisputeIdSubmitEvidence: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dispute_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubmitEvidenceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Employees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEmployeesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2EmployeesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveEmployeeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GiftCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          customer_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGiftCardsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCards: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGiftCardRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGiftCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GiftCardsActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gift_card_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGiftCardActivitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCardsActivities: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGiftCardActivityRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateGiftCardActivityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCardsFromGan: t.procedure
    .input(Schema.toStandardSchemaV1(RetrieveGiftCardFromGANRequestSchema))
    .output(Schema.toStandardSchemaV1(RetrieveGiftCardFromGANResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCardsFromNonce: t.procedure
    .input(Schema.toStandardSchemaV1(RetrieveGiftCardFromNonceRequestSchema))
    .output(Schema.toStandardSchemaV1(RetrieveGiftCardFromNonceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCardsGiftCardIdLinkCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gift_card_id: Schema.String,
          customer_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 191, {
              expected: 'a string of at most 191 characters',
            }),
          ).annotate({ description: 'The ID of the customer to be linked.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkCustomerToGiftCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2GiftCardsGiftCardIdUnlinkCustomer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gift_card_id: Schema.String,
          customer_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 191, {
              expected: 'a string of at most 191 characters',
            }),
          ).annotate({ description: '' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnlinkCustomerFromGiftCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GiftCardsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveGiftCardResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryAdjustmentAdjustmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ adjustment_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveInventoryAdjustmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryAdjustmentsAdjustmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ adjustment_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveInventoryAdjustmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryBatchChange: t.procedure
    .input(Schema.toStandardSchemaV1(BatchChangeInventoryRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchChangeInventoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryBatchRetrieveChanges: t.procedure
    .input(Schema.toStandardSchemaV1(BatchRetrieveInventoryChangesRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchRetrieveInventoryChangesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryBatchRetrieveCounts: t.procedure
    .input(Schema.toStandardSchemaV1(BatchRetrieveInventoryCountsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchRetrieveInventoryCountsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryChangesBatchCreate: t.procedure
    .input(Schema.toStandardSchemaV1(BatchChangeInventoryRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchChangeInventoryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryChangesBatchRetrieve: t.procedure
    .input(Schema.toStandardSchemaV1(BatchRetrieveInventoryChangesRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchRetrieveInventoryChangesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InventoryCountsBatchRetrieve: t.procedure
    .input(Schema.toStandardSchemaV1(BatchRetrieveInventoryCountsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchRetrieveInventoryCountsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryPhysicalCountPhysicalCountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ physical_count_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveInventoryPhysicalCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryPhysicalCountsPhysicalCountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ physical_count_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveInventoryPhysicalCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryTransfersTransferId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ transfer_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveInventoryTransferResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryCatalogObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_object_id: Schema.String,
          location_ids: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveInventoryCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InventoryCatalogObjectIdChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalog_object_id: Schema.String,
          location_ids: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveInventoryChangesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Invoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInvoicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Invoices: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInvoiceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchInvoicesRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchInvoicesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2InvoicesInvoiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invoice_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetInvoiceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2InvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String,
          fields_to_clear: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The list of fields to clear.\nFor examples, see [Update an invoice](https://developer.squareup.com/docs/invoices-api/overview#update-an-invoice).',
            }),
          ),
          idempotency_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'A unique string that identifies the `UpdateInvoice` request. If you do not\nprovide `idempotency_key` (or provide an empty string as the value), the endpoint\ntreats each request as independent.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
            }),
          ),
          invoice: InvoiceSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2InvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String,
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicesInvoiceIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String,
          version: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The version of the [invoice](https://developer.squareup.com/reference/square_2021-08-18/objects/Invoice) to cancel.\nIf you do not know the version, you can call \n[GetInvoice](https://developer.squareup.com/reference/square_2021-08-18/invoices-api/get-invoice) or [ListInvoices](https://developer.squareup.com/reference/square_2021-08-18/invoices-api/list-invoices).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2InvoicesInvoiceIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String,
          idempotency_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'A unique string that identifies the `PublishInvoice` request. If you do not \nprovide `idempotency_key` (or provide an empty string as the value), the endpoint \ntreats each request as independent.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
            }),
          ),
          version: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The version of the [invoice](https://developer.squareup.com/reference/square_2021-08-18/objects/Invoice) to publish.\nThis must match the current version of the invoice; otherwise, the request is rejected.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublishInvoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborBreakTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBreakTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LaborBreakTypes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBreakTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBreakTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborBreakTypesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBreakTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LaborBreakTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, break_type: BreakTypeSchema })),
    )
    .output(Schema.toStandardSchemaV1(UpdateBreakTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LaborBreakTypesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteBreakTypeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborEmployeeWages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEmployeeWagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborEmployeeWagesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetEmployeeWageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LaborShifts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateShiftRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateShiftResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LaborShiftsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchShiftsRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchShiftsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborShiftsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetShiftResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LaborShiftsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, shift: ShiftSchema })))
    .output(Schema.toStandardSchemaV1(UpdateShiftResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LaborShiftsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteShiftResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborTeamMemberWages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTeamMemberWagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborTeamMemberWagesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTeamMemberWageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LaborWorkweekConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkweekConfigsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LaborWorkweekConfigsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, workweek_config: WorkweekConfigSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateWorkweekConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Locations: t.procedure
    .output(Schema.toStandardSchemaV1(ListLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Locations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ location_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveLocationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2LocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, location: Schema.optionalKey(LocationSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LocationsLocationIdCheckouts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          additional_recipients: Schema.optionalKey(
            Schema.Array(ChargeRequestAdditionalRecipientSchema).annotate({
              description:
                'The basic primitive of a multi-party transaction. The value is optional.\nThe transaction facilitated by you can be split from here.\n\nIf you provide this value, the `amount_money` value in your `additional_recipients` field\ncannot be more than 90% of the `total_money` calculated by Square for your order.\nThe `location_id` must be a valid seller location where the checkout is occurring.\n\nThis field requires `PAYMENTS_WRITE_ADDITIONAL_RECIPIENTS` OAuth permission.\n\nThis field is currently not supported in the Square Sandbox.',
            }),
          ),
          ask_for_shipping_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, Square Checkout collects shipping information on your behalf and stores \nthat information with the transaction information in the Square Seller Dashboard.\n\nDefault: `false`.',
            }),
          ),
          idempotency_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 192, {
              expected: 'a string of at most 192 characters',
            }),
          ).annotate({
            description:
              'A unique string that identifies this checkout among others you have created. It can be\nany valid string but must be unique for every order sent to Square Checkout for a given location ID.\n\nThe idempotency key is used to avoid processing the same order more than once. If you are \nunsure whether a particular checkout was created successfully, you can attempt it again with\nthe same idempotency key and all the same other parameters without worrying about creating duplicates.\n\nYou should use a random number/string generator native to the language\nyou are working in to generate strings for your idempotency keys.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          }),
          merchant_support_email: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ).annotate({
              description:
                "The email address to display on the Square Checkout confirmation page\nand confirmation email that the buyer can use to contact the seller.\n\nIf this value is not set, the confirmation page and email display the\nprimary email address associated with the seller's Square account.\n\nDefault: none; only exists if explicitly set.",
            }),
          ),
          note: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({
              description:
                'An optional note to associate with the `checkout` object.\n\nThis value cannot exceed 60 characters.',
            }),
          ),
          order: CreateOrderRequestSchema,
          pre_populate_buyer_email: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ).annotate({
              description:
                "If provided, the buyer's email is prepopulated on the checkout page\nas an editable text field.\n\nDefault: none; only exists if explicitly set.",
            }),
          ),
          pre_populate_shipping_address: Schema.optionalKey(AddressSchema),
          redirect_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 800, {
                expected: 'a string of at most 800 characters',
              }),
            ).annotate({
              description:
                'The URL to redirect to after the checkout is completed with `checkoutId`,\n`transactionId`, and `referenceId` appended as URL parameters. For example,\nif the provided redirect URL is `http://www.example.com/order-complete`, a\nsuccessful transaction redirects the customer to:\n\n<pre><code>http://www.example.com/order-complete?checkoutId=xxxxxx&amp;referenceId=xxxxxx&amp;transactionId=xxxxxx</code></pre>\n\nIf you do not provide a redirect URL, Square Checkout displays an order\nconfirmation page on your behalf; however, it is strongly recommended that\nyou provide a redirect URL so you can verify the transaction results and\nfinalize the order through your existing/normal confirmation workflow.\n\nDefault: none; only exists if explicitly set.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateCheckoutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationIdRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRefundsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTransactionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LocationsLocationIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          additional_recipients: Schema.optionalKey(
            Schema.Array(AdditionalRecipientSchema).annotate({
              description:
                'The basic primitive of multi-party transaction. The value is optional.\nThe transaction facilitated by you can be split from here.\n\nIf you provide this value, the `amount_money` value in your additional_recipients\nmust not be more than 90% of the `amount_money` value in the charge request.\nThe `location_id` must be the valid location of the app owner merchant.\n\nThis field requires the `PAYMENTS_WRITE_ADDITIONAL_RECIPIENTS` OAuth permission.\n\nThis field is currently not supported in sandbox.',
            }),
          ),
          amount_money: MoneySchema,
          billing_address: Schema.optionalKey(AddressSchema),
          buyer_email_address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The buyer's email address, if available. This value is optional,\nbut this transaction is ineligible for chargeback protection if it is not\nprovided.",
            }),
          ),
          card_nonce: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 192, {
                expected: 'a string of at most 192 characters',
              }),
            ).annotate({
              description:
                'A payment token generated from the [Card.tokenize()](https://developer.squareup.com/reference/sdks/web/payments/objects/Card#Card.tokenize) that represents the card\nto charge.\n\nThe application that provides a payment token to this endpoint must be the\n_same application_ that generated the payment token with the Web Payments SDK.\nOtherwise, the nonce is invalid.\n\nDo not provide a value for this field if you provide a value for\n`customer_card_id`.',
            }),
          ),
          customer_card_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 192, {
                expected: 'a string of at most 192 characters',
              }),
            ).annotate({
              description:
                'The ID of the customer card on file to charge. Do\nnot provide a value for this field if you provide a value for `card_nonce`.\n\nIf you provide this value, you _must_ also provide a value for\n`customer_id`.',
            }),
          ),
          customer_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The ID of the customer to associate this transaction with. This field\nis required if you provide a value for `customer_card_id`, and optional\notherwise.',
            }),
          ),
          delay_capture: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, the request will only perform an Auth on the provided\ncard. You can then later perform either a Capture (with the\n[CaptureTransaction](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/capture-transaction) endpoint) or a Void\n(with the [VoidTransaction](https://developer.squareup.com/reference/square_2021-08-18/transactions-api/void-transaction) endpoint).\n\nDefault value: `false`',
            }),
          ),
          idempotency_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 192, {
              expected: 'a string of at most 192 characters',
            }),
          ).annotate({
            description:
              "A value you specify that uniquely identifies this\ntransaction among transactions you've created.\n\nIf you're unsure whether a particular transaction succeeded,\nyou can reattempt it with the same idempotency key without\nworrying about double-charging the buyer.\n\nSee [Idempotency keys](https://developer.squareup.com/docs/working-with-apis/idempotency) for more information.",
          }),
          note: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 60, {
                expected: 'a string of at most 60 characters',
              }),
            ).annotate({
              description:
                'An optional note to associate with the transaction.\n\nThis value cannot exceed 60 characters.',
            }),
          ),
          order_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 192, {
                expected: 'a string of at most 192 characters',
              }),
            ).annotate({
              description:
                "The ID of the order to associate with this transaction.\n\nIf you provide this value, the `amount_money` value of your request must\n__exactly match__ the value of the order's `total_money` field.",
            }),
          ),
          reference_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ).annotate({
              description:
                'An optional ID you can associate with the transaction for your own\npurposes (such as to associate the transaction with an entity ID in your\nown database).\n\nThis value cannot exceed 40 characters.',
            }),
          ),
          shipping_address: Schema.optionalKey(AddressSchema),
          verification_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A token generated by SqPaymentForm's verifyBuyer() that represents\ncustomer's device info and 3ds challenge result.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LocationsLocationIdTransactionsTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetrieveTransactionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LocationsLocationIdTransactionsTransactionIdCapture: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptureTransactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LocationsLocationIdTransactionsTransactionIdRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          transaction_id: Schema.String,
          amount_money: MoneySchema,
          idempotency_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 192, {
              expected: 'a string of at most 192 characters',
            }),
          ).annotate({
            description:
              "A value you specify that uniquely identifies this\nrefund among refunds you've created for the tender.\n\nIf you're unsure whether a particular refund succeeded,\nyou can reattempt it with the same idempotency key without\nworrying about duplicating the refund.\n\nSee [Idempotency keys](https://developer.squareup.com/docs/working-with-apis/idempotency) for more information.",
          }),
          reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 192, {
                expected: 'a string of at most 192 characters',
              }),
            ).annotate({
              description:
                'A description of the reason for the refund.\n\nDefault value: `Refund via API`',
            }),
          ),
          tender_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 192, {
              expected: 'a string of at most 192 characters',
            }),
          ).annotate({
            description:
              'The ID of the tender to refund.\n\nA [`Transaction`](https://developer.squareup.com/reference/square_2021-08-18/objects/Transaction) has one or more `tenders` (i.e., methods\nof payment) associated with it, and you refund each tender separately with\nthe Connect API.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateRefundResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LocationsLocationIdTransactionsTransactionIdVoid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, transaction_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoidTransactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLoyaltyAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLoyaltyAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyAccountsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchLoyaltyAccountsRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchLoyaltyAccountsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LoyaltyAccountsAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveLoyaltyAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyAccountsAccountIdAccumulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          accumulate_points: LoyaltyEventAccumulatePointsSchema,
          idempotency_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              'A unique string that identifies the `AccumulateLoyaltyPoints` request. \nKeys can be any valid string but must be unique for every request.',
          }),
          location_id: Schema.String.annotate({
            description:
              'The [location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location) where the purchase was made.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccumulateLoyaltyPointsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyAccountsAccountIdAdjust: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String,
          adjust_points: LoyaltyEventAdjustPointsSchema,
          idempotency_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              'A unique string that identifies this `AdjustLoyaltyPoints` request. \nKeys can be any valid string, but must be unique for every request.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdjustLoyaltyPointsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyEventsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchLoyaltyEventsRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchLoyaltyEventsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LoyaltyPrograms: t.procedure
    .output(Schema.toStandardSchemaV1(ListLoyaltyProgramsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LoyaltyProgramsProgramId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ program_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveLoyaltyProgramResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyProgramsProgramIdCalculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          program_id: Schema.String,
          order_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [order](https://developer.squareup.com/reference/square_2021-08-18/objects/Order) ID for which to calculate the points.\nSpecify this field if your application uses the Orders API to process orders.\nOtherwise, specify the `transaction_amount_money`.',
            }),
          ),
          transaction_amount_money: Schema.optionalKey(MoneySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalculateLoyaltyPointsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyRewards: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLoyaltyRewardRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLoyaltyRewardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyRewardsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchLoyaltyRewardsRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchLoyaltyRewardsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2LoyaltyRewardsRewardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reward_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveLoyaltyRewardResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2LoyaltyRewardsRewardId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reward_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteLoyaltyRewardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoyaltyRewardsRewardIdRedeem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reward_id: Schema.String,
          idempotency_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              'A unique string that identifies this `RedeemLoyaltyReward` request. \nKeys can be any valid string, but must be unique for every request.',
          }),
          location_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The ID of the [location](https://developer.squareup.com/reference/square_2021-08-18/objects/Location) where the reward is redeemed.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RedeemLoyaltyRewardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Merchants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cursor: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMerchantsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2MerchantsMerchantId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ merchant_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveMerchantResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Orders: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrderRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OrdersBatchRetrieve: t.procedure
    .input(Schema.toStandardSchemaV1(BatchRetrieveOrdersRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchRetrieveOrdersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OrdersCalculate: t.procedure
    .input(Schema.toStandardSchemaV1(CalculateOrderRequestSchema))
    .output(Schema.toStandardSchemaV1(CalculateOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OrdersSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchOrdersRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchOrdersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2OrdersOrderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveOrderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2OrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String,
          fields_to_clear: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The [dot notation paths](https://developer.squareup.com/docs/orders-api/manage-orders#on-dot-notation)\nfields to clear. For example, `line_items[uid].note`.\nFor more information, see [Deleting fields](https://developer.squareup.com/docs/orders-api/manage-orders#delete-fields).',
            }),
          ),
          idempotency_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 192, {
                expected: 'a string of at most 192 characters',
              }),
            ).annotate({
              description:
                'A value you specify that uniquely identifies this update request.\n\nIf you are unsure whether a particular update was applied to an order successfully,\nyou can reattempt it with the same idempotency key without\nworrying about creating duplicate updates to the order.\nThe latest order version is returned.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/basics/api101/idempotency).',
            }),
          ),
          order: Schema.optionalKey(OrderSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2OrdersOrderIdPay: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String,
          idempotency_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 192, {
              expected: 'a string of at most 192 characters',
            }),
          ).annotate({
            description:
              'A value you specify that uniquely identifies this request among requests you have sent. If\nyou are unsure whether a particular payment request was completed successfully, you can reattempt\nit with the same idempotency key without worrying about duplicate payments.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/working-with-apis/idempotency).',
          }),
          order_version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The version of the order being paid. If not supplied, the latest version will be paid.',
            }),
          ),
          payment_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The IDs of the [payments](https://developer.squareup.com/reference/square_2021-08-18/objects/Payment) to collect.\nThe payment total must match the order total.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Payments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          total: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          last_4: Schema.optionalKey(Schema.String),
          card_brand: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPaymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Payments: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePaymentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsCancel: t.procedure
    .input(Schema.toStandardSchemaV1(CancelPaymentByIdempotencyKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelPaymentByIdempotencyKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetPaymentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2PaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_id: Schema.String,
          idempotency_key: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 45, {
              expected: 'a string of at most 45 characters',
            }),
          ).annotate({
            description:
              'A unique string that identifies this `UpdatePayment` request. Keys can be any valid string\nbut must be unique for every `UpdatePayment` request.\n\nThe maximum is 45 characters.\n\nFor more information, see [Idempotency](https://developer.squareup.com/docs/basics/api101/idempotency).',
          }),
          payment: Schema.optionalKey(PaymentSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdatePaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CancelPaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2PaymentsPaymentIdComplete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CompletePaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Refunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          source_type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPaymentRefundsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Refunds: t.procedure
    .input(Schema.toStandardSchemaV1(RefundPaymentRequestSchema))
    .output(Schema.toStandardSchemaV1(RefundPaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2RefundsRefundId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ refund_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetPaymentRefundResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Sites: t.procedure.output(Schema.toStandardSchemaV1(ListSitesResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2SitesSiteIdSnippet: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveSnippetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SitesSiteIdSnippet: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, snippet: SnippetSchema })),
    )
    .output(Schema.toStandardSchemaV1(UpsertSnippetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2SitesSiteIdSnippet: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteSnippetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Subscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSubscriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SubscriptionsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchSubscriptionsRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchSubscriptionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SubscriptionsSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveSubscriptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2SubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String,
          subscription: Schema.optionalKey(SubscriptionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SubscriptionsSubscriptionIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CancelSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2SubscriptionsSubscriptionIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSubscriptionEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2SubscriptionsSubscriptionIdResume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResumeSubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TeamMembers: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTeamMemberRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTeamMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TeamMembersBulkCreate: t.procedure
    .input(Schema.toStandardSchemaV1(BulkCreateTeamMembersRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkCreateTeamMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TeamMembersBulkUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(BulkUpdateTeamMembersRequestSchema))
    .output(Schema.toStandardSchemaV1(BulkUpdateTeamMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TeamMembersSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchTeamMembersRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchTeamMembersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamMembersTeamMemberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveTeamMemberResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2TeamMembersTeamMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_member_id: Schema.String,
          team_member: Schema.optionalKey(TeamMemberSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateTeamMemberResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TeamMembersTeamMemberIdWageSetting: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_member_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(RetrieveWageSettingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2TeamMembersTeamMemberIdWageSetting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ team_member_id: Schema.String, wage_setting: WageSettingSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateWageSettingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsCheckouts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTerminalCheckoutRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTerminalCheckoutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsCheckoutsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchTerminalCheckoutsRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchTerminalCheckoutsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsCheckoutsCheckoutId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ checkout_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTerminalCheckoutResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsCheckoutsCheckoutIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ checkout_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CancelTerminalCheckoutResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsRefunds: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTerminalRefundRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTerminalRefundResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsRefundsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchTerminalRefundsRequestSchema))
    .output(Schema.toStandardSchemaV1(SearchTerminalRefundsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TerminalsRefundsTerminalRefundId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ terminal_refund_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTerminalRefundResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TerminalsRefundsTerminalRefundIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ terminal_refund_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CancelTerminalRefundResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
