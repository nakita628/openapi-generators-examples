import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        country: z.string().exactOptional(),
        date_from: z.iso.date().exactOptional(),
        date_to: z.iso.date().exactOptional(),
        id: z.uuid().meta({ description: 'A UUID string identifying this account.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsId: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    )
    .output(AccountV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsIdBalances: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsIdDetails: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'A UUID string identifying this account.' }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsIdTransactions: t.procedure
    .input(
      z.object({
        date_from: z.iso.date().exactOptional(),
        date_to: z.iso.date().exactOptional(),
        id: z.uuid().meta({ description: 'A UUID string identifying this account.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgreementsEnduser: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).default(100).exactOptional(),
        offset: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(PaginatedEndUserAgreementListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2AgreementsEnduser: t.procedure
    .input(EndUserAgreementRequestSchema)
    .output(EndUserAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AgreementsEnduserId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EndUserAgreementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2AgreementsEnduserId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2AgreementsEnduserIdAccept: t.procedure
    .input(z.object({ id: z.uuid(), ip_address: z.string(), user_agent: z.string() }))
    .output(EndUserAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Institutions: t.procedure
    .input(
      z.object({
        country: z.string().exactOptional(),
        payments_enabled: z.string().exactOptional(),
      }),
    )
    .output(z.array(IntegrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2InstitutionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Payments: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).default(100).exactOptional(),
        offset: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(PaginatedPaymentReadListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Payments: t.procedure
    .input(PaymentWriteRequestSchema)
    .output(PaymentWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsAccount: t.procedure.output(z.array(CreditorAccountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PaymentsCreditors: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        address_country: z.string().exactOptional(),
        agent: z.string().exactOptional(),
        currency: z.string().exactOptional(),
        limit: z.int().min(1).default(100).exactOptional(),
        name: z.string().exactOptional(),
        offset: z.int().min(1).default(1).exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(PaginatedCreditorAccountListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PaymentsCreditors: t.procedure
    .input(CreditorAccountWriteRequestSchema)
    .output(CreditorAccountWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsCreditorsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
    .output(CreditorAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PaymentsCreditorsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsFieldsInstitutionId: t.procedure
    .input(z.object({ institution_id: z.string() }))
    .output(z.record(z.string(), z.any()).meta({ description: 'Unspecified response body' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PaymentsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
    .output(PaymentReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PaymentsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: 'Unique entry ID' }) }))
    .output(z.record(z.string(), z.any()).meta({ description: 'Unspecified response body' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Requisitions: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).default(100).exactOptional(),
        offset: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(PaginatedRequisitionV2ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Requisitions: t.procedure
    .input(RequisitionV2RequestSchema)
    .output(SpectacularRequisitionV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RequisitionsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(RequisitionV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2RequisitionsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2TokenNew: t.procedure
    .input(JWTObtainPairRequestSchema)
    .output(SpectacularJWTObtainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2TokenRefresh: t.procedure
    .input(JWTRefreshRequestSchema)
    .output(SpectacularJWTRefreshSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
