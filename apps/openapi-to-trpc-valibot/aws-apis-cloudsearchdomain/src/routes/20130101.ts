import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SearchResponseSchema,
  SuggestResponseSchema,
  UploadDocumentsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20130101Router = t.router({
  get20130101SearchFormatSdkPrettyTrueQ: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        expr: v.optional(v.string()),
        facet: v.optional(v.string()),
        fq: v.optional(v.string()),
        highlight: v.optional(v.string()),
        partial: v.optional(v.boolean()),
        q: v.string(),
        'q.options': v.optional(v.string()),
        'q.parser': v.optional(v.picklist(['simple', 'structured', 'lucene', 'dismax'])),
        return: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer())),
        stats: v.optional(v.string()),
        format: v.literal('sdk'),
        pretty: v.literal('true'),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130101SuggestFormatSdkPrettyTrueQSuggester: t.procedure
    .input(
      v.object({
        q: v.string(),
        suggester: v.string(),
        size: v.optional(v.pipe(v.number(), v.integer())),
        format: v.literal('sdk'),
        pretty: v.literal('true'),
      }),
    )
    .output(SuggestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130101DocumentsBatchFormatSdkContentType: t.procedure
    .input(
      v.object({
        format: v.literal('sdk'),
        documents: v.pipe(
          v.string(),
          v.description('A batch of documents formatted in JSON or HTML.'),
        ),
      }),
    )
    .output(UploadDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
