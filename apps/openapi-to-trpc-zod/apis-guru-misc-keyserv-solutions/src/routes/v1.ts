import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiCredentialsSchema,
  ApiKeySchema,
  CountOfSchema,
  CurrentKeySchema,
  ExpirySchema,
  FindCredentialsSchema,
  KeyViewSchema,
  ProductCreateModifySchema,
  ProductViewSchema,
  SubscriptionCreateModifySchema,
  SubscriptionViewSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1KeysApiCurrentSerial: t.procedure
    .input(z.object({ serial: z.guid() }))
    .output(z.xor([CurrentKeySchema]).nullable())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiCustomSerial: t.procedure.input(z.object({ serial: z.guid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1KeysApiExpirySerial: t.procedure
    .input(z.object({ serial: z.guid() }))
    .output(z.xor([ExpirySchema]).nullable())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiFindSerial: t.procedure
    .input(z.object({ serial: z.guid() }))
    .output(z.xor([KeyViewSchema]).nullable())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApi: t.procedure
    .input(z.xor([ProductCreateModifySchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProductsApi: t.procedure
    .input(z.xor([ProductCreateModifySchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiCount: t.procedure
    .input(z.xor([ApiKeySchema]).nullable())
    .output(z.xor([CountOfSchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiFind: t.procedure
    .input(
      z.object({
        page: z.int32().nullable().exactOptional(),
        body: z.xor([FindCredentialsSchema]).nullable(),
      }),
    )
    .output(z.xor([ProductViewSchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiList: t.procedure
    .input(
      z.object({
        page: z.int32().nullable().exactOptional(),
        body: z.xor([ApiKeySchema]).nullable(),
      }),
    )
    .output(z.array(ProductViewSchema).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiSave: t.procedure
    .input(z.xor([ProductCreateModifySchema]).nullable())
    .output(z.xor([ProductViewSchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiSerial: t.procedure.input(z.object({ serial: z.guid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1ProductsApiSerial: t.procedure.input(z.object({ serial: z.guid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1SubscriptionsApi: t.procedure
    .input(z.xor([SubscriptionCreateModifySchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApi: t.procedure
    .input(z.xor([SubscriptionCreateModifySchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiCount: t.procedure
    .input(z.xor([ApiCredentialsSchema]).nullable())
    .output(z.xor([CountOfSchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiDisable: t.procedure
    .input(z.xor([FindCredentialsSchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsApiDisable: t.procedure
    .input(z.xor([FindCredentialsSchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiEnable: t.procedure
    .input(z.xor([FindCredentialsSchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsApiEnable: t.procedure
    .input(z.xor([FindCredentialsSchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiFind: t.procedure
    .input(z.xor([FindCredentialsSchema]).nullable())
    .output(z.xor([SubscriptionViewSchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiList: t.procedure
    .input(
      z.object({
        page: z.int32().nullable().exactOptional(),
        body: z.xor([FindCredentialsSchema]).nullable(),
      }),
    )
    .output(z.array(SubscriptionViewSchema).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiSave: t.procedure
    .input(z.xor([SubscriptionCreateModifySchema]).nullable())
    .output(z.xor([KeyViewSchema]).nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiSerial: t.procedure
    .input(z.object({ serial: z.guid(), keep: z.boolean().nullable() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsApiSerial: t.procedure
    .input(z.object({ serial: z.guid(), keep: z.boolean().nullable() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
