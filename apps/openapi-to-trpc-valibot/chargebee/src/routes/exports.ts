import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExportSchema } from '../components'

const t = initTRPC.create()

export const exportsRouter = t.router({
  postExportsCustomers: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsAttachedItems: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsTransactions: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsRamps: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDifferentialPrices: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItemFamilies: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsInvoices: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportsExportId: t.procedure
    .input(v.object({ 'export-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsPriceVariants: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItems: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsDeferredRevenue: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsRevenueRecognition: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsCreditNotes: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsCoupons: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsOrders: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsItemPrices: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportsSubscriptions: t.procedure
    .output(
      v.pipe(
        v.object({
          export: v.pipe(ExportSchema, v.description('Resource object representing export\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
