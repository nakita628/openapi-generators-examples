import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        keyword: v.string(),
        law_num: v.optional(v.string()),
        law_num_era: v.optional(LawNumEraSchema),
        law_num_num: v.optional(v.string()),
        law_num_type: v.optional(LawNumTypeSchema),
        law_num_year: v.optional(v.pipe(v.number(), v.integer())),
        law_type: v.optional(v.array(LawTypeSchema)),
        asof: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        category_cd: v.optional(v.array(CategoryCdSchema)),
        promulgation_date_from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        promulgation_date_to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        order: v.optional(v.string()),
        response_format: v.optional(v.nullable(ResponseFormatSchema)),
        sentences_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sentence_text_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        highlight_tag: v.optional(v.string()),
      }),
    )
    .output(KeywordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
