import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 50),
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
    .input(v.object({ source_id: v.string() }))
    .output(ContentImportSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiContentImportSourcesSourceId: t.procedure
    .input(
      v.object({
        source_id: v.string(),
        sync_behavior: v.pipe(
          v.picklist(['api', 'automatic', 'manual']),
          v.description(
            'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
          ),
          v.metadata({ examples: ['api'] }),
        ),
        status: v.pipe(
          v.optional(v.picklist(['active', 'deactivated']), 'active'),
          v.description('The status of the content import source.'),
          v.metadata({ examples: ['active'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
          ),
          v.metadata({ examples: ['https://help.example.com'] }),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(
              v.union([v.pipe(v.number(), v.integer()), v.array(v.pipe(v.number(), v.integer()))]),
            ),
            v.description(
              'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
            ),
            v.metadata({ examples: [[5678]] }),
          ),
        ),
        apply_audience_to_existing_content: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, the audience will be applied to all existing external pages belonging to this content import source.',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(ContentImportSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiContentImportSourcesSourceId: t.procedure
    .input(v.object({ source_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiExternalPages: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 50),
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
    .input(v.object({ page_id: v.string() }))
    .output(ExternalPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiExternalPagesPageId: t.procedure
    .input(
      v.object({
        page_id: v.string(),
        title: v.pipe(
          v.string(),
          v.description('The title of the external page.'),
          v.metadata({ examples: ['Getting started with...'] }),
        ),
        html: v.pipe(
          v.string(),
          v.description('The body of the external page in HTML.'),
          v.metadata({ examples: ['<p>Hello world!</p>'] }),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
            ),
            v.metadata({ examples: ['https://help.example.com/en/articles/1234-getting-started'] }),
          ),
        ),
        ai_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the external page should be used to answer questions by AI Agent.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_copilot_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the external page should be used to answer questions by AI Copilot.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        ai_sales_agent_availability: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the external page should be used to answer questions by AI Sales Agent.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        locale: v.pipe(
          v.string(),
          v.description(
            'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
          ),
          v.metadata({ examples: ['en'] }),
        ),
        source_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
          ),
          v.metadata({ examples: [1234] }),
        ),
        external_id: v.pipe(
          v.string(),
          v.description(
            'The identifier for the external page which was given by the source. Must be unique for the source.',
          ),
          v.metadata({ examples: ['5678'] }),
        ),
        audience_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
            ),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
      }),
    )
    .output(ExternalPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiExternalPagesPageId: t.procedure
    .input(v.object({ page_id: v.string() }))
    .output(ExternalPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExternalPagesExternalPageIdTags: t.procedure
    .input(
      v.object({
        external_page_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the tag to apply, as given by Intercom.'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
            ),
            v.metadata({ examples: ['1234'] }),
          ),
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiExternalPagesExternalPageIdTagsId: t.procedure
    .input(v.object({ external_page_id: v.string(), id: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
