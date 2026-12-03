import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          fields: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
          filter: v.array(v.string()),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          after: v.pipe(v.string(), v.minCodePoints(1)),
          order: v.array(v.string()),
        }),
      ),
    )
    .output(v.array(EntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByUidUid: t.procedure
    .input(v.object({ uid: v.string() }))
    .output(EntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEntitiesByUidUid: t.procedure.input(v.object({ uid: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEntitiesByNameKindNamespaceName: t.procedure
    .input(v.object({ kind: v.string(), namespace: v.string(), name: v.string() }))
    .output(EntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByNameKindNamespaceNameAncestry: t.procedure
    .input(v.object({ kind: v.string(), namespace: v.string(), name: v.string() }))
    .output(EntityAncestryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesByRefs: t.procedure
    .input(
      v.object({
        filter: v.optional(v.array(v.string())),
        entityRefs: v.array(v.string()),
        fields: v.optional(v.array(v.string())),
        query: v.optional(JsonObjectSchema),
      }),
    )
    .output(EntitiesBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByQuery: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          orderField: v.array(
            v.pipe(v.string(), v.description('A two-item tuple of [field, order].')),
          ),
          cursor: v.pipe(v.string(), v.minCodePoints(1)),
          filter: v.array(v.string()),
          totalItems: v.picklist(['include', 'exclude']),
          fullTextFilterTerm: v.string(),
          fullTextFilterFields: v.array(v.string()),
        }),
      ),
    )
    .output(EntitiesQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesByQuery: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          limit: v.number(),
          offset: v.number(),
          orderBy: v.array(v.object({ field: v.string(), order: v.picklist(['asc', 'desc']) })),
          fullTextFilter: v.partial(v.object({ term: v.string(), fields: v.array(v.string()) })),
          fields: v.array(v.string()),
          totalItems: v.pipe(
            v.picklist(['include', 'exclude']),
            v.description(
              "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
            ),
          ),
          query: JsonObjectSchema,
        }),
      ),
    )
    .output(EntitiesQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
