import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          law_id: v.string(),
          law_num: v.string(),
          law_num_era: LawNumEraSchema,
          law_num_num: v.string(),
          law_num_type: LawNumTypeSchema,
          law_num_year: v.pipe(v.number(), v.integer()),
          law_title: v.string(),
          law_title_kana: v.string(),
          law_type: v.array(LawTypeSchema),
          amendment_law_id: v.string(),
          asof: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          category_cd: v.array(CategoryCdSchema),
          mission: v.array(MissionSchema),
          omit_current_revision_info: v.boolean(),
          promulgation_date_from: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          promulgation_date_to: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          repeal_status: v.array(RepealStatusSchema),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          order: v.string(),
          response_format: v.nullable(ResponseFormatSchema),
        }),
      ),
    )
    .output(LawsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
