import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        fields: z.array(z.string()).exactOptional(),
        limit: z.int().min(0).exactOptional(),
        filter: z.array(z.string()).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        after: z.string().min(1).exactOptional(),
        order: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(EntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByUidUid: t.procedure
    .input(z.object({ uid: z.string() }))
    .output(EntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEntitiesByUidUid: t.procedure.input(z.object({ uid: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEntitiesByNameKindNamespaceName: t.procedure
    .input(z.object({ kind: z.string(), namespace: z.string(), name: z.string() }))
    .output(EntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByNameKindNamespaceNameAncestry: t.procedure
    .input(z.object({ kind: z.string(), namespace: z.string(), name: z.string() }))
    .output(EntityAncestryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesByRefs: t.procedure
    .input(
      z.object({
        filter: z.array(z.string()).exactOptional(),
        entityRefs: z.array(z.string()),
        fields: z.array(z.string()).exactOptional(),
        query: JsonObjectSchema.exactOptional(),
      }),
    )
    .output(EntitiesBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByQuery: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        limit: z.int().min(0).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        orderField: z
          .array(z.string().meta({ description: 'A two-item tuple of [field, order].' }))
          .exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        filter: z.array(z.string()).exactOptional(),
        totalItems: z.enum(['include', 'exclude']).exactOptional(),
        fullTextFilterTerm: z.string().exactOptional(),
        fullTextFilterFields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(EntitiesQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesByQuery: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        offset: z.number().exactOptional(),
        orderBy: z
          .array(z.object({ field: z.string(), order: z.enum(['asc', 'desc']) }))
          .exactOptional(),
        fullTextFilter: z
          .object({ term: z.string().exactOptional(), fields: z.array(z.string()).exactOptional() })
          .exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        totalItems: z
          .enum(['include', 'exclude'])
          .meta({
            description:
              "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
          })
          .exactOptional(),
        query: JsonObjectSchema.exactOptional(),
      }),
    )
    .output(EntitiesQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
