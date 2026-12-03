import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TrackingCategoriesSchema,
  TrackingCategorySchema,
  TrackingOptionSchema,
  TrackingOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const TrackingCategoriesRouter = t.router({
  getTrackingCategories: t.procedure
    .input(
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        includeArchived: z.boolean().exactOptional(),
      }),
    )
    .output(TrackingCategoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTrackingCategories: t.procedure
    .input(TrackingCategorySchema)
    .output(TrackingCategoriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingCategoriesTrackingCategoryID: t.procedure
    .input(z.object({ TrackingCategoryID: z.uuid() }))
    .output(TrackingCategoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingCategoriesTrackingCategoryID: t.procedure
    .input(
      z.object({
        TrackingCategoryID: z.uuid(),
        TrackingOptionID: z
          .uuid()
          .meta({
            description:
              'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
          })
          .exactOptional(),
        Name: z
          .string()
          .max(100)
          .meta({
            description:
              'The name of the tracking category e.g. Department, Region (max length = 100)',
          })
          .exactOptional(),
        Option: z
          .string()
          .max(100)
          .meta({
            description:
              'The option name of the tracking option e.g. East, West (max length = 100)',
          })
          .exactOptional(),
        Status: z
          .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
          .meta({ description: 'The status of a tracking category' })
          .exactOptional(),
        Options: z
          .array(TrackingOptionSchema)
          .meta({ description: 'See Tracking Options' })
          .exactOptional(),
      }),
    )
    .output(TrackingCategoriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingCategoriesTrackingCategoryID: t.procedure
    .input(z.object({ TrackingCategoryID: z.uuid() }))
    .output(TrackingCategoriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTrackingCategoriesTrackingCategoryIDOptions: t.procedure
    .input(
      z.object({
        TrackingCategoryID: z.uuid(),
        TrackingOptionID: z
          .uuid()
          .meta({
            description:
              'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
          })
          .exactOptional(),
        Name: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the tracking option e.g. Marketing, East (max length = 100)',
          })
          .exactOptional(),
        Status: z
          .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
          .meta({ description: 'The status of a tracking option' })
          .exactOptional(),
      }),
    )
    .output(TrackingOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID: t.procedure
    .input(
      z.object({
        TrackingCategoryID: z.uuid(),
        TrackingOptionID: z.uuid(),
        Name: z
          .string()
          .max(100)
          .meta({
            description: 'The name of the tracking option e.g. Marketing, East (max length = 100)',
          })
          .exactOptional(),
        Status: z
          .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
          .meta({ description: 'The status of a tracking option' })
          .exactOptional(),
      }),
    )
    .output(TrackingOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID: t.procedure
    .input(z.object({ TrackingCategoryID: z.uuid(), TrackingOptionID: z.uuid() }))
    .output(TrackingOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
