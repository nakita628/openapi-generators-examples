import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssetOrderBySchema,
  AssetOrderSchema,
  AssetVisibilitySchema,
  TimeBucketAssetResponseDtoSchema,
  TimeBucketsResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const timelineRouter = t.router({
  getTimelineBucket: t.procedure
    .input(
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        bbox: z
          .string()
          .meta({ examples: ['11.075683,49.416711,11.117589,49.454875'] })
          .exactOptional(),
        hasCoordinates: z.boolean().exactOptional(),
        isFavorite: z.boolean().exactOptional(),
        isTrashed: z.boolean().exactOptional(),
        key: z.string().exactOptional(),
        order: AssetOrderSchema.exactOptional(),
        orderBy: AssetOrderBySchema.exactOptional(),
        personId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        slug: z.string().exactOptional(),
        tagId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        timeBucket: z.string().meta({ examples: ['2024-01-01T00:00:00.000Z'] }),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
        withCoordinates: z.boolean().exactOptional(),
        withPartners: z.boolean().exactOptional(),
        withStacked: z.boolean().exactOptional(),
      }),
    )
    .output(TimeBucketAssetResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineBuckets: t.procedure
    .input(
      z.object({
        albumId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        bbox: z
          .string()
          .meta({ examples: ['11.075683,49.416711,11.117589,49.454875'] })
          .exactOptional(),
        hasCoordinates: z.boolean().exactOptional(),
        isFavorite: z.boolean().exactOptional(),
        isTrashed: z.boolean().exactOptional(),
        key: z.string().exactOptional(),
        order: AssetOrderSchema.exactOptional(),
        orderBy: AssetOrderBySchema.exactOptional(),
        personId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        slug: z.string().exactOptional(),
        tagId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        userId: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .exactOptional(),
        visibility: AssetVisibilitySchema.exactOptional(),
        withCoordinates: z.boolean().exactOptional(),
        withPartners: z.boolean().exactOptional(),
        withStacked: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(TimeBucketsResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
