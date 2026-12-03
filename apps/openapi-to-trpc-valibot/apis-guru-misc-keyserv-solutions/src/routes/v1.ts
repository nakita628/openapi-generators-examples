import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.nullable(v.union([CurrentKeySchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiCustomSerial: t.procedure
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiExpirySerial: t.procedure
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.nullable(v.union([ExpirySchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiFindSerial: t.procedure
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .output(v.nullable(v.union([KeyViewSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApi: t.procedure
    .input(v.nullable(v.union([ProductCreateModifySchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProductsApi: t.procedure
    .input(v.nullable(v.union([ProductCreateModifySchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiCount: t.procedure
    .input(v.nullable(v.union([ApiKeySchema])))
    .output(v.nullable(v.union([CountOfSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiFind: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        body: v.nullable(v.union([FindCredentialsSchema])),
      }),
    )
    .output(v.nullable(v.union([ProductViewSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiList: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        body: v.nullable(v.union([ApiKeySchema])),
      }),
    )
    .output(v.nullable(v.array(ProductViewSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiSave: t.procedure
    .input(v.nullable(v.union([ProductCreateModifySchema])))
    .output(v.nullable(v.union([ProductViewSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiSerial: t.procedure
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsApiSerial: t.procedure
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsApi: t.procedure
    .input(v.nullable(v.union([SubscriptionCreateModifySchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApi: t.procedure
    .input(v.nullable(v.union([SubscriptionCreateModifySchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiCount: t.procedure
    .input(v.nullable(v.union([ApiCredentialsSchema])))
    .output(v.nullable(v.union([CountOfSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiDisable: t.procedure
    .input(v.nullable(v.union([FindCredentialsSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsApiDisable: t.procedure
    .input(v.nullable(v.union([FindCredentialsSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiEnable: t.procedure
    .input(v.nullable(v.union([FindCredentialsSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsApiEnable: t.procedure
    .input(v.nullable(v.union([FindCredentialsSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiFind: t.procedure
    .input(v.nullable(v.union([FindCredentialsSchema])))
    .output(v.nullable(v.union([SubscriptionViewSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiList: t.procedure
    .input(
      v.object({
        page: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        body: v.nullable(v.union([FindCredentialsSchema])),
      }),
    )
    .output(v.nullable(v.array(SubscriptionViewSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiSave: t.procedure
    .input(v.nullable(v.union([SubscriptionCreateModifySchema])))
    .output(v.nullable(v.union([KeyViewSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiSerial: t.procedure
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        keep: v.nullable(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsApiSerial: t.procedure
    .input(
      v.object({
        serial: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
          ),
        ),
        keep: v.nullable(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
