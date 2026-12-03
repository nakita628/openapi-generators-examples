import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CategoryCdSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  LawsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from '../components'

const t = initTRPC.create()

export const lawsRouter = t.router({
  getLaws: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          law_id: Schema.optionalKey(Schema.String),
          law_num: Schema.optionalKey(Schema.String),
          law_num_era: Schema.optionalKey(LawNumEraSchema),
          law_num_num: Schema.optionalKey(Schema.String),
          law_num_type: Schema.optionalKey(LawNumTypeSchema),
          law_num_year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          law_title: Schema.optionalKey(Schema.String),
          law_title_kana: Schema.optionalKey(Schema.String),
          law_type: Schema.optionalKey(Schema.Array(LawTypeSchema)),
          amendment_law_id: Schema.optionalKey(Schema.String),
          asof: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          category_cd: Schema.optionalKey(Schema.Array(CategoryCdSchema)),
          mission: Schema.optionalKey(Schema.Array(MissionSchema)),
          omit_current_revision_info: Schema.optionalKey(Schema.Boolean),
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
          repeal_status: Schema.optionalKey(Schema.Array(RepealStatusSchema)),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          order: Schema.optionalKey(Schema.String),
          response_format: Schema.optionalKey(Schema.NullOr(ResponseFormatSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LawsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
