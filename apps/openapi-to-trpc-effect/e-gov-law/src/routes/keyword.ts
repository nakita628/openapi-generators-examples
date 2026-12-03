import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyword: Schema.String,
          law_num: Schema.optionalKey(Schema.String),
          law_num_era: Schema.optionalKey(LawNumEraSchema),
          law_num_num: Schema.optionalKey(Schema.String),
          law_num_type: Schema.optionalKey(LawNumTypeSchema),
          law_num_year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          law_type: Schema.optionalKey(Schema.Array(LawTypeSchema)),
          asof: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          category_cd: Schema.optionalKey(Schema.Array(CategoryCdSchema)),
          promulgation_date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          promulgation_date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          order: Schema.optionalKey(Schema.String),
          response_format: Schema.optionalKey(Schema.NullOr(ResponseFormatSchema)),
          sentences_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sentence_text_size: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          highlight_tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeywordResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
