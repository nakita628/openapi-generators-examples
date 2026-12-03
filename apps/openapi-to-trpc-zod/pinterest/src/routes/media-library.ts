import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MediaLibraryAssetCreateEntrySchema,
  MediaLibraryAssetSchema,
  MediaLibraryAssetTypeSchema,
  MediaLibraryAssetUpdateEntrySchema,
  MediaLibraryAssetsCreateResultSchema,
  MediaLibraryAssetsDeleteResultSchema,
  MediaLibraryAssetsListResponseSchema,
  MediaLibraryAssetsUpdateResultSchema,
  MediaLibrarySortOrderSchema,
  PinterestLibISO8601DateFormatSchema,
  PinterestLibIntegerFormatTypeSchema,
} from '../components'

const t = initTRPC.create()

export const mediaLibraryRouter = t.router({
  getMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        names: z.array(z.string()).exactOptional(),
        asset_ids: z.array(PinterestLibIntegerFormatTypeSchema).exactOptional(),
        asset_types: z.array(MediaLibraryAssetTypeSchema).exactOptional(),
        has_been_promoted: z.boolean().exactOptional(),
        from_date: PinterestLibISO8601DateFormatSchema.exactOptional(),
        to_date: PinterestLibISO8601DateFormatSchema.exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        sort_order: MediaLibrarySortOrderSchema.exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
        pagination_token: z.string().exactOptional(),
      }),
    )
    .output(MediaLibraryAssetsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        assets: z
          .array(MediaLibraryAssetCreateEntrySchema)
          .min(1)
          .max(100)
          .meta({ description: 'Assets to create' }),
      }),
    )
    .output(MediaLibraryAssetsCreateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_ids: z.array(PinterestLibIntegerFormatTypeSchema).min(1).max(100),
      }),
    )
    .output(MediaLibraryAssetsDeleteResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        assets: z
          .array(MediaLibraryAssetUpdateEntrySchema)
          .min(1)
          .max(100)
          .meta({ description: 'Assets to update. Each entry is identified by its `asset_id`.' }),
      }),
    )
    .output(MediaLibraryAssetsUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaLibraryBusinessesBusinessIdAssetsAssetId: t.procedure
    .input(
      z.object({
        business_id: z.string().regex(/^\d+$/).min(1).max(20),
        asset_id: z.string().regex(/^\d+$/).min(1).max(20),
      }),
    )
    .output(MediaLibraryAssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
