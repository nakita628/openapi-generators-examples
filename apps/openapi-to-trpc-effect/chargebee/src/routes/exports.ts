import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExportSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsCustomers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsAttachedItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsTransactions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsRamps: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDifferentialPrices: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItemFamilies: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsInvoices: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'export-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsPriceVariants: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItems: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDeferredRevenue: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsRevenueRecognition: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsCreditNotes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsCoupons: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsOrders: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItemPrices: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsSubscriptions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          export: ExportSchema.annotate({ description: 'Resource object representing export\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
