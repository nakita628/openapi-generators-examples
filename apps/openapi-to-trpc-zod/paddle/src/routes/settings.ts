import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .output(z.object({ data: BalanceCurrencySchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsBalanceCurrency: t.procedure
    .input(BalanceCurrencyUpdateSchema)
    .output(z.object({ data: BalanceCurrencySchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutFeatures: t.procedure
    .output(z.object({ data: CheckoutFeaturesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutFeatures: t.procedure
    .input(CheckoutFeaturesUpdateSchema)
    .output(z.object({ data: CheckoutFeaturesSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutPaymentMethods: t.procedure
    .output(z.object({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutPaymentMethods: t.procedure
    .input(CheckoutPaymentMethodSettingsUpdateSchema)
    .output(z.object({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutRecovery: t.procedure
    .output(z.object({ data: CheckoutRecoverySchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutRecovery: t.procedure
    .input(CheckoutRecoveryUpdateSchema)
    .output(z.object({ data: CheckoutRecoverySchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutStylesOverlay: t.procedure
    .output(z.object({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutStylesOverlay: t.procedure
    .input(CheckoutStylesOverlayUpdateSchema)
    .output(z.object({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCheckoutUrl: t.procedure
    .output(z.object({ data: CheckoutUrlSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCheckoutUrl: t.procedure
    .input(CheckoutUrlUpdateSchema)
    .output(z.object({ data: CheckoutUrlSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsCurrencyConversions: t.procedure
    .output(z.object({ data: CurrencyConversionsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsCurrencyConversions: t.procedure
    .input(CurrencyConversionsUpdateSchema)
    .output(z.object({ data: CurrencyConversionsSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsStatementDescriptor: t.procedure
    .output(z.object({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsStatementDescriptor: t.procedure
    .input(StatementDescriptorSettingsUpdateSchema)
    .output(z.object({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsTax: t.procedure
    .output(z.object({ data: TaxSettingsSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSettingsTax: t.procedure
    .input(TaxSettingsUpdateSchema)
    .output(z.object({ data: TaxSettingsSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
