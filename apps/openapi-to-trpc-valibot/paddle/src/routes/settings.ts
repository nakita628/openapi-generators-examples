import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(v.object({ data: BalanceCurrencySchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsBalanceCurrency: t.procedure
    .input(BalanceCurrencyUpdateSchema)
    .output(v.object({ data: BalanceCurrencySchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutFeatures: t.procedure
    .output(v.object({ data: CheckoutFeaturesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutFeatures: t.procedure
    .input(CheckoutFeaturesUpdateSchema)
    .output(v.object({ data: CheckoutFeaturesSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutPaymentMethods: t.procedure
    .output(v.object({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutPaymentMethods: t.procedure
    .input(CheckoutPaymentMethodSettingsUpdateSchema)
    .output(v.object({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutRecovery: t.procedure
    .output(v.object({ data: CheckoutRecoverySchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutRecovery: t.procedure
    .input(CheckoutRecoveryUpdateSchema)
    .output(v.object({ data: CheckoutRecoverySchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutStylesOverlay: t.procedure
    .output(v.object({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutStylesOverlay: t.procedure
    .input(CheckoutStylesOverlayUpdateSchema)
    .output(v.object({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutUrl: t.procedure
    .output(v.object({ data: CheckoutUrlSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutUrl: t.procedure
    .input(CheckoutUrlUpdateSchema)
    .output(v.object({ data: CheckoutUrlSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCurrencyConversions: t.procedure
    .output(v.object({ data: CurrencyConversionsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCurrencyConversions: t.procedure
    .input(CurrencyConversionsUpdateSchema)
    .output(v.object({ data: CurrencyConversionsSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsStatementDescriptor: t.procedure
    .output(v.object({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsStatementDescriptor: t.procedure
    .input(StatementDescriptorSettingsUpdateSchema)
    .output(v.object({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTax: t.procedure
    .output(v.object({ data: TaxSettingsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsTax: t.procedure
    .input(TaxSettingsUpdateSchema)
    .output(v.object({ data: TaxSettingsSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
