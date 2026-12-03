import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentImportSourcesListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiContentImportSources: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContentImportSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(ContentImportSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiContentImportSourcesSourceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ source_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContentImportSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiContentImportSourcesSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_id: Schema.String,
          sync_behavior: Schema.Literals(['api', 'automatic', 'manual']).annotate({
            description:
              'If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api.',
            jsonSchemaExamples: ['api'],
          }),
          status: Schema.Literals(['active', 'deactivated'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({
              description: 'The status of the content import source.',
              jsonSchemaExamples: ['active'],
            }),
          url: Schema.String.annotate({
            description:
              'The URL of the content import source. It must be an http or https URL whose host is a valid public domain name. This may only be different from the existing value if the sync behavior is API.',
            jsonSchemaExamples: ['https://help.example.com'],
          }),
          audience_ids: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.Number.check(Schema.isInt()),
                Schema.Array(Schema.Number.check(Schema.isInt())),
              ]),
            ).annotate({
              description:
                'The unique identifiers for the audiences to associate with this content import source. Can be a single integer or an array of integers. Set to null or an empty array to remove all audiences.',
              jsonSchemaExamples: [[5678]],
            }),
          ),
          apply_audience_to_existing_content: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When true, the audience will be applied to all existing external pages belonging to this content import source.',
            jsonSchemaExamples: [false],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentImportSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiContentImportSourcesSourceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ source_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiExternalPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalPagesListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExternalPages: t.procedure
    .input(Schema.toStandardSchemaV1(CreateExternalPageRequestSchema))
    .output(Schema.toStandardSchemaV1(ExternalPageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiExternalPagesPageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ page_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExternalPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiExternalPagesPageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_id: Schema.String,
          title: Schema.String.annotate({
            description: 'The title of the external page.',
            jsonSchemaExamples: ['Getting started with...'],
          }),
          html: Schema.String.annotate({
            description: 'The body of the external page in HTML.',
            jsonSchemaExamples: ['<p>Hello world!</p>'],
          }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. If omitted, the page's existing URL is removed.",
              jsonSchemaExamples: ['https://help.example.com/en/articles/1234-getting-started'],
            }),
          ),
          ai_agent_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the external page should be used to answer questions by AI Agent.',
              jsonSchemaExamples: [true],
            }),
          ),
          ai_copilot_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the external page should be used to answer questions by AI Copilot.',
              jsonSchemaExamples: [true],
            }),
          ),
          ai_sales_agent_availability: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the external page should be used to answer questions by AI Sales Agent.',
              jsonSchemaExamples: [true],
            }),
          ),
          locale: Schema.String.annotate({
            description:
              'The language code of the external page, for example `en` or `fr`. It must be a language supported by the workspace.',
            jsonSchemaExamples: ['en'],
          }),
          source_id: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response.',
            jsonSchemaExamples: [1234],
          }),
          external_id: Schema.String.annotate({
            description:
              'The identifier for the external page which was given by the source. Must be unique for the source.',
            jsonSchemaExamples: ['5678'],
          }),
          audience_ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'The list of audience IDs to target this external page to for Fin AI Agent. Replaces all existing audience memberships. Omitting the field leaves existing audience memberships unchanged. Pass `[]` to clear all audience memberships. Unknown audience IDs return a `404` error.',
              jsonSchemaExamples: [[1, 2]],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalPageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiExternalPagesPageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ page_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExternalPageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiExternalPagesExternalPageIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_page_id: Schema.String,
          id: Schema.String.annotate({
            description: 'The unique identifier of the tag to apply, as given by Intercom.',
            jsonSchemaExamples: ['7522907'],
          }),
          admin_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiExternalPagesExternalPageIdTagsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ external_page_id: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
