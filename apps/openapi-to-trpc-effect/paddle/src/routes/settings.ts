import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BalanceCurrencySchema,
  BalanceCurrencyUpdateSchema,
  CheckoutFeaturesSchema,
  CheckoutFeaturesUpdateSchema,
  CheckoutPaymentMethodSettingsSchema,
  CheckoutPaymentMethodSettingsUpdateSchema,
  CheckoutRecoverySchema,
  CheckoutRecoveryUpdateSchema,
  CheckoutStylesOverlaySchema,
  CheckoutStylesOverlayUpdateSchema,
  CheckoutUrlSchema,
  CheckoutUrlUpdateSchema,
  CurrencyConversionsSchema,
  CurrencyConversionsUpdateSchema,
  MetaSchema,
  StatementDescriptorSettingsSchema,
  StatementDescriptorSettingsUpdateSchema,
  TaxSettingsSchema,
  TaxSettingsUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsBalanceCurrency: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: BalanceCurrencySchema, meta: MetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsBalanceCurrency: t.procedure
    .input(Schema.toStandardSchemaV1(BalanceCurrencyUpdateSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: BalanceCurrencySchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutFeatures: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: CheckoutFeaturesSchema, meta: MetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutFeatures: t.procedure
    .input(Schema.toStandardSchemaV1(CheckoutFeaturesUpdateSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: CheckoutFeaturesSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutPaymentMethods: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutPaymentMethods: t.procedure
    .input(Schema.toStandardSchemaV1(CheckoutPaymentMethodSettingsUpdateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutRecovery: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: CheckoutRecoverySchema, meta: MetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutRecovery: t.procedure
    .input(Schema.toStandardSchemaV1(CheckoutRecoveryUpdateSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: CheckoutRecoverySchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutStylesOverlay: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutStylesOverlay: t.procedure
    .input(Schema.toStandardSchemaV1(CheckoutStylesOverlayUpdateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutUrl: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: CheckoutUrlSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutUrl: t.procedure
    .input(Schema.toStandardSchemaV1(CheckoutUrlUpdateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: CheckoutUrlSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCurrencyConversions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: CurrencyConversionsSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCurrencyConversions: t.procedure
    .input(Schema.toStandardSchemaV1(CurrencyConversionsUpdateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: CurrencyConversionsSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsStatementDescriptor: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsStatementDescriptor: t.procedure
    .input(Schema.toStandardSchemaV1(StatementDescriptorSettingsUpdateSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTax: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: TaxSettingsSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsTax: t.procedure
    .input(Schema.toStandardSchemaV1(TaxSettingsUpdateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: TaxSettingsSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
