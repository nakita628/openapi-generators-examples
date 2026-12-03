import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExportSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsCustomers: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsAttachedItems: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsTransactions: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsRamps: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDifferentialPrices: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItemFamilies: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsInvoices: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(z.object({ 'export-id': z.string() }))
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsPriceVariants: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItems: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDeferredRevenue: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsRevenueRecognition: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsCreditNotes: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsCoupons: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsOrders: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItemPrices: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsSubscriptions: t.procedure
    .output(
      z
        .object({
          export: ExportSchema.meta({ description: 'Resource object representing export\n' }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
