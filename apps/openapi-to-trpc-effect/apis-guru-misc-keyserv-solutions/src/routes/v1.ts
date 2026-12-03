import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([CurrentKeySchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiCustomSerial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiExpirySerial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ExpirySchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KeysApiFindSerial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([KeyViewSchema]))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApi: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductCreateModifySchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProductsApi: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductCreateModifySchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ApiKeySchema]))))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([CountOfSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiFind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          body: Schema.NullOr(Schema.Union([FindCredentialsSchema])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductViewSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          body: Schema.NullOr(Schema.Union([ApiKeySchema])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Array(ProductViewSchema))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiSave: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductCreateModifySchema]))))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ProductViewSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsApiSerial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsApiSerial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsApi: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionCreateModifySchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApi: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionCreateModifySchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([ApiCredentialsSchema]))))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([CountOfSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsApiDisable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SubscriptionsApiEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiFind: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([FindCredentialsSchema]))))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionViewSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
          body: Schema.NullOr(Schema.Union([FindCredentialsSchema])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Array(SubscriptionViewSchema))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiSave: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([SubscriptionCreateModifySchema]))))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Union([KeyViewSchema]))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsApiSerial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          keep: Schema.NullOr(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsApiSerial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.String.check(
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
            ),
          ),
          keep: Schema.NullOr(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
