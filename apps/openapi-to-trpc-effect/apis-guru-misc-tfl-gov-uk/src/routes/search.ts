import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TflApiPresentationEntitiesSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchBusSchedules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(Schema.toStandardSchemaV1(TflApiPresentationEntitiesSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMetaCategories: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMetaSearchProviders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMetaSorts: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
