import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UserCreateRequestSchema,
  UserCreateResponseSchema,
  UserFinancialDataRefreshRequestSchema,
  UserFinancialDataRefreshResponseSchema,
  UserGetRequestSchema,
  UserGetResponseSchema,
  UserIdentityRemoveRequestSchema,
  UserIdentityRemoveResponseSchema,
  UserItemsAssociateRequestSchema,
  UserItemsAssociateResponseSchema,
  UserItemsGetRequestSchema,
  UserItemsGetResponseSchema,
  UserItemsRemoveRequestSchema,
  UserItemsRemoveResponseSchema,
  UserProductsTerminateRequestSchema,
  UserProductsTerminateResponseSchema,
  UserRemoveRequestSchema,
  UserRemoveResponseSchema,
  UserThirdPartyTokenCreateRequestSchema,
  UserThirdPartyTokenCreateResponseSchema,
  UserThirdPartyTokenRemoveRequestSchema,
  UserThirdPartyTokenRemoveResponseSchema,
  UserTransactionsRefreshRequestSchema,
  UserTransactionsRefreshResponseSchema,
  UserTransferLimitsGetRequestSchema,
  UserTransferLimitsGetResponseSchema,
  UserUpdateRequestSchema,
  UserUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUserTransactionsRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(UserTransactionsRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(UserTransactionsRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserFinancialDataRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(UserFinancialDataRefreshRequestSchema))
    .output(Schema.toStandardSchemaV1(UserFinancialDataRefreshResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserCreate: t.procedure
    .input(Schema.toStandardSchemaV1(UserCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(UserCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserGet: t.procedure
    .input(Schema.toStandardSchemaV1(UserGetRequestSchema))
    .output(Schema.toStandardSchemaV1(UserGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserIdentityRemove: t.procedure
    .input(Schema.toStandardSchemaV1(UserIdentityRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(UserIdentityRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UserUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(UserUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRemove: t.procedure
    .input(Schema.toStandardSchemaV1(UserRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(UserRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserProductsTerminate: t.procedure
    .input(Schema.toStandardSchemaV1(UserProductsTerminateRequestSchema))
    .output(Schema.toStandardSchemaV1(UserProductsTerminateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserTransferLimitsGet: t.procedure
    .input(Schema.toStandardSchemaV1(UserTransferLimitsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(UserTransferLimitsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserItemsGet: t.procedure
    .input(Schema.toStandardSchemaV1(UserItemsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(UserItemsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserItemsAssociate: t.procedure
    .input(Schema.toStandardSchemaV1(UserItemsAssociateRequestSchema))
    .output(Schema.toStandardSchemaV1(UserItemsAssociateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserItemsRemove: t.procedure
    .input(Schema.toStandardSchemaV1(UserItemsRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(UserItemsRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserThirdPartyTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(UserThirdPartyTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(UserThirdPartyTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserThirdPartyTokenRemove: t.procedure
    .input(Schema.toStandardSchemaV1(UserThirdPartyTokenRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(UserThirdPartyTokenRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
