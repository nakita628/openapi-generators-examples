import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.array(
        v.partial(
          v.object({
            Taxonomy: TaxonomySchema,
            total_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of related tags to this taxonomy.'),
            ),
            current_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Amount of active related tags to this taxonomy.'),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesViewTaxonomyId: t.procedure
    .input(v.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      v.partial(v.object({ Taxonomy: TaxonomySchema, entries: v.array(TaxonomyEntrySchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesEnableTaxonomyId: t.procedure
    .input(v.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy enabled'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/enable/1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesDisableTaxonomyId: t.procedure
    .input(v.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Taxonomy disabled'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/disabled/1234'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesUpdate: t.procedure
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
          ),
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Successfully updated 120 taxonomy libraries.'] }),
          ),
          url: v.pipe(v.string(), v.metadata({ examples: ['/taxonomies/update'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesTaxonomyTagsTaxonomyId: t.procedure
    .input(v.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      v.partial(
        v.object({ Taxonomy: TaxonomySchema, entries: v.array(ExtendedTaxonomyEntrySchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesExportTaxonomyId: t.procedure
    .input(v.object({ taxonomyId: TaxonomyIdSchema }))
    .output(
      v.partial(
        v.object({
          namespace: TaxonomyNamespaceSchema,
          description: TaxonomyDescriptionSchema,
          version: v.pipe(v.number(), v.integer()),
          exclusive: v.boolean(),
          predicates: v.array(TaxonomyPredicateExportSchema),
          values: v.array(TaxonomyValueExportSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
