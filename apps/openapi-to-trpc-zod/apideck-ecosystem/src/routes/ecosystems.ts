import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ ecosystem_id: z.string() }))
    .output(GetEcosystemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategories: t.procedure
    .input(
      z.object({
        ecosystem_id: z.string(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
      }),
    )
    .output(GetCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategoriesId: t.procedure
    .input(z.object({ ecosystem_id: z.string(), id: z.string() }))
    .output(GetCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCategoriesIdListings: t.procedure
    .input(
      z.object({
        ecosystem_id: z.string(),
        id: z.string(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollections: t.procedure
    .input(
      z.object({
        ecosystem_id: z.string(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
      }),
    )
    .output(GetCollectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollectionsId: t.procedure
    .input(z.object({ ecosystem_id: z.string(), id: z.string() }))
    .output(GetCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdCollectionsIdListings: t.procedure
    .input(
      z.object({
        ecosystem_id: z.string(),
        id: z.string(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdListings: t.procedure
    .input(
      z.object({
        ecosystem_id: z.string(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        external_id: z.string().exactOptional(),
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdListingsId: t.procedure
    .input(z.object({ ecosystem_id: z.string(), id: z.string() }))
    .output(GetListingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProducts: t.procedure
    .input(z.object({ ecosystem_id: z.string() }))
    .output(GetProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProductsId: t.procedure
    .input(z.object({ ecosystem_id: z.string(), id: z.string() }))
    .output(GetProductResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEcosystemsEcosystemIdProductsIdListings: t.procedure
    .input(
      z.object({
        ecosystem_id: z.string(),
        id: z.string(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
      }),
    )
    .output(GetListingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
