import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        names: v.optional(v.array(v.string())),
        asset_ids: v.optional(v.array(PinterestLibIntegerFormatTypeSchema)),
        asset_types: v.optional(v.array(MediaLibraryAssetTypeSchema)),
        has_been_promoted: v.optional(v.boolean()),
        from_date: v.optional(PinterestLibISO8601DateFormatSchema),
        to_date: v.optional(PinterestLibISO8601DateFormatSchema),
        tags: v.optional(v.array(v.string())),
        sort_order: v.optional(MediaLibrarySortOrderSchema),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
        pagination_token: v.optional(v.string()),
      }),
    )
    .output(MediaLibraryAssetsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        assets: v.pipe(
          v.pipe(v.array(MediaLibraryAssetCreateEntrySchema), v.minLength(1), v.maxLength(100)),
          v.description('Assets to create'),
        ),
      }),
    )
    .output(MediaLibraryAssetsCreateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_ids: v.pipe(
          v.array(PinterestLibIntegerFormatTypeSchema),
          v.minLength(1),
          v.maxLength(100),
        ),
      }),
    )
    .output(MediaLibraryAssetsDeleteResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMediaLibraryBusinessesBusinessIdAssets: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        assets: v.pipe(
          v.pipe(v.array(MediaLibraryAssetUpdateEntrySchema), v.minLength(1), v.maxLength(100)),
          v.description('Assets to update. Each entry is identified by its `asset_id`.'),
        ),
      }),
    )
    .output(MediaLibraryAssetsUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaLibraryBusinessesBusinessIdAssetsAssetId: t.procedure
    .input(
      v.object({
        business_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
        asset_id: v.pipe(v.string(), v.regex(/^\d+$/), v.minCodePoints(1), v.maxCodePoints(20)),
      }),
    )
    .output(MediaLibraryAssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
