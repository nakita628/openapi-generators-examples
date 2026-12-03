import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EntityFacetsResponseSchema, JsonObjectSchema } from '../components'

const t = initTRPC.create()

export const entityFacetsRouter = t.router({
  getEntityFacets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facet: Schema.Array(Schema.String),
          filter: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityFacetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntityFacets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          facets: Schema.Array(Schema.String),
          query: Schema.optionalKey(JsonObjectSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityFacetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
