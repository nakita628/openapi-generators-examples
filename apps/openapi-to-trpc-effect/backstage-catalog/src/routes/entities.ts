import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EntitiesBatchResponseSchema,
  EntitiesQueryResponseSchema,
  EntityAncestryResponseSchema,
  EntitySchema,
  JsonObjectSchema,
} from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          filter: Schema.optionalKey(Schema.Array(Schema.String)),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          order: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByUidUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String })))
    .output(Schema.toStandardSchemaV1(EntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEntitiesByUidUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByNameKindNamespaceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ kind: Schema.String, namespace: Schema.String, name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByNameKindNamespaceNameAncestry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ kind: Schema.String, namespace: Schema.String, name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityAncestryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesByRefs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.Array(Schema.String)),
          entityRefs: Schema.Array(Schema.String),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          query: Schema.optionalKey(JsonObjectSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitiesBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          orderField: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ description: 'A two-item tuple of [field, order].' }),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          filter: Schema.optionalKey(Schema.Array(Schema.String)),
          totalItems: Schema.optionalKey(Schema.Literals(['include', 'exclude'])),
          fullTextFilterTerm: Schema.optionalKey(Schema.String),
          fullTextFilterFields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitiesQueryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesByQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
          offset: Schema.optionalKey(Schema.Number),
          orderBy: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ field: Schema.String, order: Schema.Literals(['asc', 'desc']) }),
            ),
          ),
          fullTextFilter: Schema.optionalKey(
            Schema.Struct({
              term: Schema.optionalKey(Schema.String),
              fields: Schema.optionalKey(Schema.Array(Schema.String)),
            }),
          ),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          totalItems: Schema.optionalKey(
            Schema.Literals(['include', 'exclude']).annotate({
              description:
                "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
            }),
          ),
          query: Schema.optionalKey(JsonObjectSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitiesQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
