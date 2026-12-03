import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(v.object({ where: v.string(), order: v.string(), includeArchived: v.boolean() })),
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
    .input(
      v.object({
        TrackingCategoryID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TrackingCategoriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingCategoriesTrackingCategoryID: t.procedure
    .input(
      v.object({
        TrackingCategoryID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        TrackingOptionID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
            ),
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The name of the tracking category e.g. Department, Region (max length = 100)',
            ),
          ),
        ),
        Option: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The option name of the tracking option e.g. East, West (max length = 100)',
            ),
          ),
        ),
        Status: v.optional(
          v.pipe(
            v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
            v.description('The status of a tracking category'),
          ),
        ),
        Options: v.optional(
          v.pipe(v.array(TrackingOptionSchema), v.description('See Tracking Options')),
        ),
      }),
    )
    .output(TrackingCategoriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingCategoriesTrackingCategoryID: t.procedure
    .input(
      v.object({
        TrackingCategoryID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TrackingCategoriesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTrackingCategoriesTrackingCategoryIDOptions: t.procedure
    .input(
      v.object({
        TrackingCategoryID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        TrackingOptionID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
            ),
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The name of the tracking option e.g. Marketing, East (max length = 100)',
            ),
          ),
        ),
        Status: v.optional(
          v.pipe(
            v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
            v.description('The status of a tracking option'),
          ),
        ),
      }),
    )
    .output(TrackingOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID: t.procedure
    .input(
      v.object({
        TrackingCategoryID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        TrackingOptionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The name of the tracking option e.g. Marketing, East (max length = 100)',
            ),
          ),
        ),
        Status: v.optional(
          v.pipe(
            v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
            v.description('The status of a tracking option'),
          ),
        ),
      }),
    )
    .output(TrackingOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID: t.procedure
    .input(
      v.object({
        TrackingCategoryID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        TrackingOptionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TrackingOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
