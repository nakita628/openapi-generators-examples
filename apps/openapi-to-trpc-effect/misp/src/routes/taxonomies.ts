import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            Taxonomy: Schema.optionalKey(TaxonomySchema),
            total_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Amount of related tags to this taxonomy.',
              }),
            ),
            current_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Amount of active related tags to this taxonomy.',
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesViewTaxonomyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Taxonomy: Schema.optionalKey(TaxonomySchema),
          entries: Schema.optionalKey(Schema.Array(TaxonomyEntrySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesEnableTaxonomyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy enabled'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy enabled'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/taxonomies/enable/1234'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesDisableTaxonomyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy disabled'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Taxonomy disabled'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/taxonomies/disabled/1234'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesUpdate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Successfully updated 120 taxonomy libraries.'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Successfully updated 120 taxonomy libraries.'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/taxonomies/update'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesTaxonomyTagsTaxonomyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Taxonomy: Schema.optionalKey(TaxonomySchema),
          entries: Schema.optionalKey(Schema.Array(ExtendedTaxonomyEntrySchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesExportTaxonomyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonomyId: TaxonomyIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(TaxonomyNamespaceSchema),
          description: Schema.optionalKey(TaxonomyDescriptionSchema),
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          exclusive: Schema.optionalKey(Schema.Boolean),
          predicates: Schema.optionalKey(Schema.Array(TaxonomyPredicateExportSchema)),
          values: Schema.optionalKey(Schema.Array(TaxonomyValueExportSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
