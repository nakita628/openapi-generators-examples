import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        query: z.string().max(500).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(50).default(10).exactOptional(),
        states: z.array(z.enum(['published', 'draft'])).exactOptional(),
        locales: z.array(z.string()).exactOptional(),
        tag_ids: z.array(z.int()).exactOptional(),
        tag_operator: z.enum(['IN', 'NIN']).exactOptional(),
        any_tag_ids: z.array(z.int()).exactOptional(),
        folder_ids: z.array(z.int()).exactOptional(),
        folder_entity_type: z.literal('folder').exactOptional(),
        content_types: z
          .array(
            z.enum([
              'snippet',
              'external_content',
              'file_source_content',
              'internal_article',
              'article',
            ]),
          )
          .exactOptional(),
        copilot_state: z.enum(['on', 'off']).exactOptional(),
        fin_service_state: z.enum(['on', 'off']).exactOptional(),
        fin_sales_state: z.enum(['on', 'off']).exactOptional(),
        created_by_ids: z.array(z.int()).exactOptional(),
        last_updated_by_ids: z.array(z.int()).exactOptional(),
        created_at_after: z.int().exactOptional(),
        created_at_before: z.int().exactOptional(),
        updated_at_after: z.int().exactOptional(),
        updated_at_before: z.int().exactOptional(),
      }),
    )
    .output(ContentSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
