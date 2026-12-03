import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CatalogsLocaleSchema,
  CollaborativeCatalogFiltersSchema,
  CollaborativeCatalogSchema,
  CountrySchema,
} from '../components'

const t = initTRPC.create()

export const collaborativeCatalogsRouter = t.router({
  postCollaborativeCatalogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_account_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^\d+$/),
              Schema.makeFilter((input) => [...input].length <= 18, {
                expected: 'a string of at most 18 characters',
              }),
            ),
          ),
          country: Schema.optionalKey(
            CountrySchema.annotate({ description: "The collaborative catalog's country." }),
          ),
          filters: CollaborativeCatalogFiltersSchema.annotate({
            description: 'Product filters for the collaborative catalog.',
          }),
          locale: Schema.optionalKey(
            CatalogsLocaleSchema.annotate({ description: "The collaborative catalog's locale." }),
          ),
          name: Schema.String.annotate({
            description: 'A human-friendly name associated to the collaborative catalog.',
            jsonSchemaExamples: ['My RMN Catalog'],
          }),
          parent_catalog_id: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
            description: 'Parent retail catalog ID. Must reference an existing retail catalog.',
            jsonSchemaExamples: ['864344156814050111'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollaborativeCatalogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
