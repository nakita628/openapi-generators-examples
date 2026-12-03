import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TagsAllTimeSeriesRequestSchema,
  TagsAllTimeSeriesResponseSchema,
  TagsDeleteRequestSchema,
  TagsDeleteResponseSchema,
  TagsInfoRequestSchema,
  TagsInfoResponseSchema,
  TagsListRequestSchema,
  TagsListResponseSchema,
  TagsTimeSeriesRequestSchema,
  TagsTimeSeriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  postTagsList: t.procedure
    .input(Schema.toStandardSchemaV1(TagsListRequestSchema))
    .output(Schema.toStandardSchemaV1(TagsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(TagsDeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(TagsDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsInfo: t.procedure
    .input(Schema.toStandardSchemaV1(TagsInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(TagsInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsTimeSeries: t.procedure
    .input(Schema.toStandardSchemaV1(TagsTimeSeriesRequestSchema))
    .output(Schema.toStandardSchemaV1(TagsTimeSeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsAllTimeSeries: t.procedure
    .input(Schema.toStandardSchemaV1(TagsAllTimeSeriesRequestSchema))
    .output(Schema.toStandardSchemaV1(TagsAllTimeSeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
