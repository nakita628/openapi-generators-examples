import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ElmSchema, LawDataResponseSchema, ResponseFormatSchema } from '../components'

const t = initTRPC.create()

export const lawDataRouter = t.router({
  getLawDataLawIdOrNumOrRevisionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          law_id_or_num_or_revision_id: Schema.String,
          law_full_text_format: Schema.NullOr(ResponseFormatSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
          asof: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          elm: Schema.optionalKey(ElmSchema),
          json_format: Schema.optionalKey(Schema.NullOr(Schema.Literals(['full', 'light']))),
          omit_amendment_suppl_provision: Schema.optionalKey(Schema.Boolean),
          include_attached_file_content: Schema.optionalKey(Schema.Boolean),
          response_format: Schema.NullOr(ResponseFormatSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(null)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LawDataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
