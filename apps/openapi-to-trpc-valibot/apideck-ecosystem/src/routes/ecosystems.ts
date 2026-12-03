import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetCategoriesResponseSchema,
  GetCategoryResponseSchema,
  GetCollectionResponseSchema,
  GetCollectionsResponseSchema,
  GetEcosystemResponseSchema,
  GetListingResponseSchema,
  GetListingsResponseSchema,
  GetProductResponseSchema,
  GetProductsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const ecosystemsRouter = t.router({
  getEcosystemsEcosystemId: t.procedure
    .input(v.object({ ecosystem_id: v.string() }))
    .output(GetEcosystemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategories: t.procedure
    .input(
      v.object({
        ecosystem_id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(GetCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategoriesId: t.procedure
    .input(v.object({ ecosystem_id: v.string(), id: v.string() }))
    .output(GetCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategoriesIdListings: t.procedure
    .input(
      v.object({
        ecosystem_id: v.string(),
        id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollections: t.procedure
    .input(
      v.object({
        ecosystem_id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(GetCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollectionsId: t.procedure
    .input(v.object({ ecosystem_id: v.string(), id: v.string() }))
    .output(GetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollectionsIdListings: t.procedure
    .input(
      v.object({
        ecosystem_id: v.string(),
        id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdListings: t.procedure
    .input(
      v.object({
        ecosystem_id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        external_id: v.optional(v.string()),
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdListingsId: t.procedure
    .input(v.object({ ecosystem_id: v.string(), id: v.string() }))
    .output(GetListingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProducts: t.procedure
    .input(v.object({ ecosystem_id: v.string() }))
    .output(GetProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProductsId: t.procedure
    .input(v.object({ ecosystem_id: v.string(), id: v.string() }))
    .output(GetProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProductsIdListings: t.procedure
    .input(
      v.object({
        ecosystem_id: v.string(),
        id: v.string(),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
