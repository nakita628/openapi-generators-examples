import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          includeArchived: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackingCategoriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTrackingCategories: t.procedure
    .input(Schema.toStandardSchemaV1(TrackingCategorySchema))
    .output(Schema.toStandardSchemaV1(TrackingCategoriesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingCategoriesTrackingCategoryID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackingCategoriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingCategoriesTrackingCategoryID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrackingCategoryID: Schema.String.check(Schema.isUUID()),
          TrackingOptionID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The name of the tracking category e.g. Department, Region (max length = 100)',
            }),
          ),
          Option: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The option name of the tracking option e.g. East, West (max length = 100)',
            }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'ARCHIVED', 'DELETED']).annotate({
              description: 'The status of a tracking category',
            }),
          ),
          Options: Schema.optionalKey(
            Schema.Array(TrackingOptionSchema).annotate({ description: 'See Tracking Options' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackingCategoriesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingCategoriesTrackingCategoryID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ TrackingCategoryID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackingCategoriesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTrackingCategoriesTrackingCategoryIDOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrackingCategoryID: Schema.String.check(Schema.isUUID()),
          TrackingOptionID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The name of the tracking option e.g. Marketing, East (max length = 100)',
            }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'ARCHIVED', 'DELETED']).annotate({
              description: 'The status of a tracking option',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackingOptionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrackingCategoryID: Schema.String.check(Schema.isUUID()),
          TrackingOptionID: Schema.String.check(Schema.isUUID()),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The name of the tracking option e.g. Marketing, East (max length = 100)',
            }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['ACTIVE', 'ARCHIVED', 'DELETED']).annotate({
              description: 'The status of a tracking option',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackingOptionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrackingCategoryID: Schema.String.check(Schema.isUUID()),
          TrackingOptionID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackingOptionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
