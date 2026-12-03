import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        query: z.string().meta({ examples: ['Mulan'] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z
          .array(z.union([MovieResultSchema, TvResultSchema, PersonResultSchema]))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchKeyword: t.procedure
    .input(
      z.object({
        query: z.string().meta({ examples: ['christmas'] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(KeywordSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchCompany: t.procedure
    .input(
      z.object({
        query: z.string().meta({ examples: ['Disney'] }),
        page: z
          .number()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        totalPages: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        totalResults: z
          .number()
          .meta({ examples: [200] })
          .exactOptional(),
        results: z.array(CompanySchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
