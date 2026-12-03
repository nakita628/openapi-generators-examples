import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContentImportSourceSchema,
  ContentImportSourcesListSchema,
  CreateContentImportSourceRequestSchema,
  CreateExternalPageRequestSchema,
  ExternalPageSchema,
  ExternalPagesListSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const aiRouter = t.router({
  getAiContentImportSources: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(150).default(50).exactOptional(),
      }),
    )
    .output(ContentImportSourcesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiContentImportSources: t.procedure
    .input(CreateContentImportSourceRequestSchema)
    .output(ContentImportSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiContentImportSourcesSourceId: t.procedure
    .input(z.object({ source_id: z.string() }))
    .output(ContentImportSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiContentImportSourcesSourceId: t.procedure
    .input(
      z.object({
        source_id: z.string(),
        sync_behavior: z
          .enum(['api', 'automatic', 'manual'])
          .meta({
            description:
              'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
            examples: ['api'],
          }),
        status: z
          .enum(['active', 'deactivated'])
          .default('active')
          .meta({ description: 'The status of the content import source.', examples: ['active'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
            examples: ['https://help.example.com'],
          }),
        audience_ids: z
          .xor([z.int(), z.array(z.int())])
          .nullable()
          .meta({
            description:
              'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
            examples: [[5678]],
          })
          .exactOptional(),
        apply_audience_to_existing_content: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, the audience will be applied to all existing external pages belonging to this content import source.',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(ContentImportSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiContentImportSourcesSourceId: t.procedure
    .input(z.object({ source_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiExternalPages: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        per_page: z.int().min(1).max(150).default(50).exactOptional(),
      }),
    )
    .output(ExternalPagesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExternalPages: t.procedure
    .input(CreateExternalPageRequestSchema)
    .output(ExternalPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiExternalPagesPageId: t.procedure
    .input(z.object({ page_id: z.string() }))
    .output(ExternalPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiExternalPagesPageId: t.procedure
    .input(
      z.object({
        page_id: z.string(),
        title: z
          .string()
          .meta({
            description: 'The title of the external page.',
            examples: ['Getting started with...'],
          }),
        html: z
          .string()
          .meta({
            description: 'The body of the external page in HTML.',
            examples: ['<p>Hello world!</p>'],
          }),
        url: z
          .string()
          .meta({
            description:
              "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
            examples: ['https://help.example.com/en/articles/1234-getting-started'],
          })
          .exactOptional(),
        ai_agent_availability: z
          .boolean()
          .meta({
            description:
              'Whether the external page should be used to answer questions by AI Agent.',
            examples: [true],
          })
          .exactOptional(),
        ai_copilot_availability: z
          .boolean()
          .meta({
            description:
              'Whether the external page should be used to answer questions by AI Copilot.',
            examples: [true],
          })
          .exactOptional(),
        ai_sales_agent_availability: z
          .boolean()
          .meta({
            description:
              'Whether the external page should be used to answer questions by AI Sales Agent.',
            examples: [true],
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({
            description:
              'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
            examples: ['en'],
          }),
        source_id: z
          .int()
          .meta({
            description:
              'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
            examples: [1234],
          }),
        external_id: z
          .string()
          .meta({
            description:
              'The identifier for the external page which was given by the source. Must be unique for the source.',
            examples: ['5678'],
          }),
        audience_ids: z
          .array(z.int())
          .nullable()
          .meta({
            description:
              'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
            examples: [[1, 2]],
          })
          .exactOptional(),
      }),
    )
    .output(ExternalPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiExternalPagesPageId: t.procedure
    .input(z.object({ page_id: z.string() }))
    .output(ExternalPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExternalPagesExternalPageIdTags: t.procedure
    .input(
      z.object({
        external_page_id: z.string(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the tag to apply, as given by Intercom.',
            examples: ['7522907'],
          }),
        admin_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
            examples: ['1234'],
          })
          .exactOptional(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiExternalPagesExternalPageIdTagsId: t.procedure
    .input(z.object({ external_page_id: z.string(), id: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
