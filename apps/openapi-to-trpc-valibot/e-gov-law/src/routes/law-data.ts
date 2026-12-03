import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ElmSchema, LawDataResponseSchema, ResponseFormatSchema } from '../components'

const t = initTRPC.create()

export const lawDataRouter = t.router({
  getLawDataLawIdOrNumOrRevisionId: t.procedure
    .input(
      v.object({
        law_id_or_num_or_revision_id: v.string(),
        law_full_text_format: v.optional(v.nullable(ResponseFormatSchema), null),
        asof: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        elm: v.optional(ElmSchema),
        json_format: v.optional(v.nullable(v.picklist(['full', 'light']))),
        omit_amendment_suppl_provision: v.optional(v.boolean()),
        include_attached_file_content: v.optional(v.boolean()),
        response_format: v.optional(v.nullable(ResponseFormatSchema), null),
      }),
    )
    .output(LawDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
