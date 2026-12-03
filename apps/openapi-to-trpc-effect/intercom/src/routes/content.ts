import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ContentBulkActionRequestSchema,
  ContentBulkActionResponseSchema,
  ContentSearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const contentRouter = t.router({
  postContentBulkActions: t.procedure
    .input(Schema.toStandardSchemaV1(ContentBulkActionRequestSchema))
    .output(Schema.toStandardSchemaV1(ContentBulkActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          states: Schema.optionalKey(Schema.Array(Schema.Literals(['published', 'draft']))),
          locales: Schema.optionalKey(Schema.Array(Schema.String)),
          tag_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          tag_operator: Schema.optionalKey(Schema.Literals(['IN', 'NIN'])),
          any_tag_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          folder_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          folder_entity_type: Schema.optionalKey(Schema.Literal('folder')),
          content_types: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'snippet',
                'external_content',
                'file_source_content',
                'internal_article',
                'article',
              ]),
            ),
          ),
          copilot_state: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          fin_service_state: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          fin_sales_state: Schema.optionalKey(Schema.Literals(['on', 'off'])),
          created_by_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          last_updated_by_ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
          created_at_after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          created_at_before: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at_after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updated_at_before: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
