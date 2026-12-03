import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(TagsListRequestSchema)
    .output(TagsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsDelete: t.procedure
    .input(TagsDeleteRequestSchema)
    .output(TagsDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsInfo: t.procedure
    .input(TagsInfoRequestSchema)
    .output(TagsInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsTimeSeries: t.procedure
    .input(TagsTimeSeriesRequestSchema)
    .output(TagsTimeSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagsAllTimeSeries: t.procedure
    .input(TagsAllTimeSeriesRequestSchema)
    .output(TagsAllTimeSeriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
