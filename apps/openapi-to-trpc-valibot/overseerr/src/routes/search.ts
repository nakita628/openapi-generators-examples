import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CompanySchema,
  KeywordSchema,
  MovieResultSchema,
  PersonResultSchema,
  TvResultSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['Mulan'] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(v.union([MovieResultSchema, TvResultSchema, PersonResultSchema])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchKeyword: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['christmas'] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(KeywordSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchCompany: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.metadata({ examples: ['Disney'] })),
        page: v.pipe(v.optional(v.number(), 1), v.metadata({ examples: [1] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          totalPages: v.pipe(v.number(), v.metadata({ examples: [20] })),
          totalResults: v.pipe(v.number(), v.metadata({ examples: [200] })),
          results: v.array(CompanySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
