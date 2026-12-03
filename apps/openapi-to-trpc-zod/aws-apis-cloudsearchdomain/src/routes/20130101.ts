import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SearchResponseSchema,
  SuggestResponseSchema,
  UploadDocumentsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20130101Router = t.router({
  get20130101SearchFormatSdkPrettyTrueQ: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        expr: z.string().exactOptional(),
        facet: z.string().exactOptional(),
        fq: z.string().exactOptional(),
        highlight: z.string().exactOptional(),
        partial: z.boolean().exactOptional(),
        q: z.string(),
        'q.options': z.string().exactOptional(),
        'q.parser': z.enum(['simple', 'structured', 'lucene', 'dismax']).exactOptional(),
        return: z.string().exactOptional(),
        size: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        start: z.int().exactOptional(),
        stats: z.string().exactOptional(),
        format: z.literal('sdk'),
        pretty: z.literal('true'),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130101SuggestFormatSdkPrettyTrueQSuggester: t.procedure
    .input(
      z.object({
        q: z.string(),
        suggester: z.string(),
        size: z.int().exactOptional(),
        format: z.literal('sdk'),
        pretty: z.literal('true'),
      }),
    )
    .output(SuggestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130101DocumentsBatchFormatSdkContentType: t.procedure
    .input(
      z.object({
        format: z.literal('sdk'),
        documents: z
          .string()
          .meta({ description: 'A batch of documents formatted in JSON or HTML.' }),
      }),
    )
    .output(UploadDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
