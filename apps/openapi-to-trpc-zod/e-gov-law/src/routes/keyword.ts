import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CategoryCdSchema,
  KeywordResponseSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  ResponseFormatSchema,
} from '../components'

const t = initTRPC.create()

export const keywordRouter = t.router({
  getKeyword: t.procedure
    .input(
      z.object({
        keyword: z.string(),
        law_num: z.string().exactOptional(),
        law_num_era: LawNumEraSchema.exactOptional(),
        law_num_num: z.string().exactOptional(),
        law_num_type: LawNumTypeSchema.exactOptional(),
        law_num_year: z.int().exactOptional(),
        law_type: z.array(LawTypeSchema).exactOptional(),
        asof: z.iso.date().exactOptional(),
        category_cd: z.array(CategoryCdSchema).exactOptional(),
        promulgation_date_from: z.iso.date().exactOptional(),
        promulgation_date_to: z.iso.date().exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        order: z.string().exactOptional(),
        response_format: ResponseFormatSchema.nullable().exactOptional(),
        sentences_limit: z.int32().exactOptional(),
        sentence_text_size: z.int32().exactOptional(),
        highlight_tag: z.string().exactOptional(),
      }),
    )
    .output(KeywordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
