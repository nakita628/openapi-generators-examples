import { initTRPC, TRPCError } from '@trpc/server'
import {
  ItemAccessTokenInvalidateRequestSchema,
  ItemAccessTokenInvalidateResponseSchema,
  ItemActivityListRequestSchema,
  ItemActivityListResponseSchema,
  ItemApplicationListRequestSchema,
  ItemApplicationListResponseSchema,
  ItemApplicationScopesUpdateRequestSchema,
  ItemApplicationScopesUpdateResponseSchema,
  ItemApplicationUnlinkRequestSchema,
  ItemApplicationUnlinkResponseSchema,
  ItemGetRequestSchema,
  ItemGetResponseSchema,
  ItemImportRequestSchema,
  ItemImportResponseSchema,
  ItemProductsTerminateRequestSchema,
  ItemProductsTerminateResponseSchema,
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
  postItemActivityList: t.procedure
    .input(ItemActivityListRequestSchema)
    .output(ItemActivityListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemApplicationList: t.procedure
    .input(ItemApplicationListRequestSchema)
    .output(ItemApplicationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemApplicationUnlink: t.procedure
    .input(ItemApplicationUnlinkRequestSchema)
    .output(ItemApplicationUnlinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemApplicationScopesUpdate: t.procedure
    .input(ItemApplicationScopesUpdateRequestSchema)
    .output(ItemApplicationScopesUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemGet: t.procedure
    .input(ItemGetRequestSchema)
    .output(ItemGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemRemove: t.procedure
    .input(ItemRemoveRequestSchema)
    .output(ItemRemoveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemProductsTerminate: t.procedure
    .input(ItemProductsTerminateRequestSchema)
    .output(ItemProductsTerminateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemWebhookUpdate: t.procedure
    .input(ItemWebhookUpdateRequestSchema)
    .output(ItemWebhookUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemAccessTokenInvalidate: t.procedure
    .input(ItemAccessTokenInvalidateRequestSchema)
    .output(ItemAccessTokenInvalidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemPublicTokenExchange: t.procedure
    .input(ItemPublicTokenExchangeRequestSchema)
    .output(ItemPublicTokenExchangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemPublicTokenCreate: t.procedure
    .input(ItemPublicTokenCreateRequestSchema)
    .output(ItemPublicTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postItemImport: t.procedure
    .input(ItemImportRequestSchema)
    .output(ItemImportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
