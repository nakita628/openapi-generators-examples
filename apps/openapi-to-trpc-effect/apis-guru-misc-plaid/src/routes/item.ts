import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ItemAccessTokenInvalidateRequestSchema,
  ItemAccessTokenInvalidateResponseSchema,
  ItemActivityListRequestSchema,
  ItemActivityListResponseSchema,
  ItemApplicationListRequestSchema,
  ItemApplicationListResponseSchema,
  ItemApplicationScopesUpdateRequestSchema,
  ItemApplicationScopesUpdateResponseSchema,
  ItemGetRequestSchema,
  ItemGetResponseSchema,
  ItemImportRequestSchema,
  ItemImportResponseSchema,
  ItemPublicTokenCreateRequestSchema,
  ItemPublicTokenCreateResponseSchema,
  ItemPublicTokenExchangeRequestSchema,
  ItemPublicTokenExchangeResponseSchema,
  ItemRemoveRequestSchema,
  ItemRemoveResponseSchema,
  ItemWebhookUpdateRequestSchema,
  ItemWebhookUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const itemRouter = t.router({
  postItemAccessTokenInvalidate: t.procedure
    .input(Schema.toStandardSchemaV1(ItemAccessTokenInvalidateRequestSchema))
    .output(Schema.toStandardSchemaV1(ItemAccessTokenInvalidateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemActivityList: t.procedure
    .input(Schema.toStandardSchemaV1(ItemActivityListRequestSchema))
    .output(Schema.toStandardSchemaV1(ItemActivityListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemApplicationList: t.procedure
    .input(Schema.toStandardSchemaV1(ItemApplicationListRequestSchema))
    .output(Schema.toStandardSchemaV1(ItemApplicationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemApplicationScopesUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ItemApplicationScopesUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(ItemApplicationScopesUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemGet: t.procedure
    .input(Schema.toStandardSchemaV1(ItemGetRequestSchema))
    .output(Schema.toStandardSchemaV1(ItemGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemImport: t.procedure
    .input(Schema.toStandardSchemaV1(ItemImportRequestSchema))
    .output(Schema.toStandardSchemaV1(ItemImportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemPublicTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(ItemPublicTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ItemPublicTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemPublicTokenExchange: t.procedure
    .input(Schema.toStandardSchemaV1(ItemPublicTokenExchangeRequestSchema))
    .output(Schema.toStandardSchemaV1(ItemPublicTokenExchangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemRemove: t.procedure
    .input(Schema.toStandardSchemaV1(ItemRemoveRequestSchema))
    .output(Schema.toStandardSchemaV1(ItemRemoveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemWebhookUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(ItemWebhookUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(ItemWebhookUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
