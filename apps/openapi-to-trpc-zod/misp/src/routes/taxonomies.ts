import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExtendedTaxonomyEntrySchema,
  TaxonomyDescriptionSchema,
  TaxonomyEntrySchema,
  TaxonomyIdSchema,
  TaxonomyNamespaceSchema,
  TaxonomyPredicateExportSchema,
  TaxonomySchema,
  TaxonomyValueExportSchema,
} from '../components'

const t = initTRPC.create()

export const taxonomiesRouter = t.router({
  getTaxonomies: t.procedure
    .output(
      z.array(
        z.object({
          Taxonomy: TaxonomySchema.exactOptional(),
          total_count: z
            .int()
            .meta({ description: 'Amount of related tags to this taxonomy.' })
            .exactOptional(),
          current_count: z
            .int()
            .meta({ description: 'Amount of active related tags to this taxonomy.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesViewTaxonomyId: t.procedure
    .input(z.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      z.object({
        Taxonomy: TaxonomySchema.exactOptional(),
        entries: z.array(TaxonomyEntrySchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesEnableTaxonomyId: t.procedure
    .input(z.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Taxonomy enabled'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Taxonomy enabled'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/taxonomies/enable/1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesDisableTaxonomyId: t.procedure
    .input(z.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Taxonomy disabled'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Taxonomy disabled'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/taxonomies/disabled/1234'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesUpdate: t.procedure
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Successfully updated 120 taxonomy libraries.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Successfully updated 120 taxonomy libraries.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/taxonomies/update'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesTaxonomyTagsTaxonomyId: t.procedure
    .input(z.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      z.object({
        Taxonomy: TaxonomySchema.exactOptional(),
        entries: z.array(ExtendedTaxonomyEntrySchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesExportTaxonomyId: t.procedure
    .input(z.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      z.object({
        namespace: TaxonomyNamespaceSchema.exactOptional(),
        description: TaxonomyDescriptionSchema.exactOptional(),
        version: z.int().exactOptional(),
        exclusive: z.boolean().exactOptional(),
        predicates: z.array(TaxonomyPredicateExportSchema).exactOptional(),
        values: z.array(TaxonomyValueExportSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
