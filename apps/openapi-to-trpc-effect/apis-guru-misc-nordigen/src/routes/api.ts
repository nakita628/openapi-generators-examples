import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AccountV2Schema,
  CreditorAccountSchema,
  CreditorAccountWriteRequestSchema,
  CreditorAccountWriteSchema,
  EndUserAgreementRequestSchema,
  EndUserAgreementSchema,
  IntegrationSchema,
  JWTObtainPairRequestSchema,
  JWTRefreshRequestSchema,
  PaginatedCreditorAccountListSchema,
  PaginatedEndUserAgreementListSchema,
  PaginatedPaymentReadListSchema,
  PaginatedRequisitionV2ListSchema,
  PaymentReadSchema,
  PaymentWriteRequestSchema,
  PaymentWriteSchema,
  RequisitionV2RequestSchema,
  RequisitionV2Schema,
  SpectacularJWTObtainSchema,
  SpectacularJWTRefreshSchema,
  SpectacularRequisitionV2Schema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2AccountsPremiumIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsIdBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsIdDetails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string identifying this account.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgreementsEnduser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedEndUserAgreementListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AgreementsEnduser: t.procedure
    .input(Schema.toStandardSchemaV1(EndUserAgreementRequestSchema))
    .output(Schema.toStandardSchemaV1(EndUserAgreementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgreementsEnduserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(EndUserAgreementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AgreementsEnduserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2AgreementsEnduserIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          ip_address: Schema.String,
          user_agent: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndUserAgreementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Institutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          payments_enabled: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IntegrationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2InstitutionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(IntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Payments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPaymentReadListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Payments: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentWriteRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsAccount: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CreditorAccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsCreditors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          address_country: Schema.optionalKey(Schema.String),
          agent: Schema.optionalKey(Schema.String),
          currency: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          name: Schema.optionalKey(Schema.String),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedCreditorAccountListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PaymentsCreditors: t.procedure
    .input(Schema.toStandardSchemaV1(CreditorAccountWriteRequestSchema))
    .output(Schema.toStandardSchemaV1(CreditorAccountWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsCreditorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreditorAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PaymentsCreditorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsFieldsInstitutionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Unknown).annotate({
          description: 'Unspecified response body',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique entry ID' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(Schema.String, Schema.Unknown).annotate({
          description: 'Unspecified response body',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Requisitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRequisitionV2ListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Requisitions: t.procedure
    .input(Schema.toStandardSchemaV1(RequisitionV2RequestSchema))
    .output(Schema.toStandardSchemaV1(SpectacularRequisitionV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequisitionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(RequisitionV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RequisitionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TokenNew: t.procedure
    .input(Schema.toStandardSchemaV1(JWTObtainPairRequestSchema))
    .output(Schema.toStandardSchemaV1(SpectacularJWTObtainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TokenRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(JWTRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(SpectacularJWTRefreshSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
