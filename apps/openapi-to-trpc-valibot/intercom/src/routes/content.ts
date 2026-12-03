import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ContentBulkActionRequestSchema,
  ContentBulkActionResponseSchema,
  ContentSearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const contentRouter = t.router({
  postContentBulkActions: t.procedure
    .input(ContentBulkActionRequestSchema)
    .output(ContentBulkActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearch: t.procedure
    .input(
      v.object({
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 10),
        states: v.optional(v.array(v.picklist(['published', 'draft']))),
        locales: v.optional(v.array(v.string())),
        tag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        tag_operator: v.optional(v.picklist(['IN', 'NIN'])),
        any_tag_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        folder_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        folder_entity_type: v.optional(v.literal('folder')),
        content_types: v.optional(
          v.array(
            v.picklist([
              'snippet',
              'external_content',
              'file_source_content',
              'internal_article',
              'article',
            ]),
          ),
        ),
        copilot_state: v.optional(v.picklist(['on', 'off'])),
        fin_service_state: v.optional(v.picklist(['on', 'off'])),
        fin_sales_state: v.optional(v.picklist(['on', 'off'])),
        created_by_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        last_updated_by_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        created_at_after: v.optional(v.pipe(v.number(), v.integer())),
        created_at_before: v.optional(v.pipe(v.number(), v.integer())),
        updated_at_after: v.optional(v.pipe(v.number(), v.integer())),
        updated_at_before: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ContentSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
