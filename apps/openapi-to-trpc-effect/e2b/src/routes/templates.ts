import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AssignTemplateTagsRequestSchema,
  AssignedTemplateTagsSchema,
  DeleteTemplateTagsRequestSchema,
  LogLevelSchema,
  LogsDirectionSchema,
  LogsSourceSchema,
  TemplateAliasResponseSchema,
  TemplateBuildFileUploadSchema,
  TemplateBuildInfoSchema,
  TemplateBuildLogsResponseSchema,
  TemplateBuildStatusSchema,
  TemplateBuildWithTagsSchema,
  TemplateSchema,
  TemplateTagAssignmentsResponseSchema,
  TemplateTagExistsResponseSchema,
  TemplateTagGroupsResponseSchema,
  TemplateTagSchema,
  TemplateTagsCountResponseSchema,
  TemplateWithBuildsSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplatesTemplateIDFilesHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          hash: Schema.String.check(Schema.isPattern(/^[0-9a-f]{64}$/)).annotate({
            description: 'Hash of the files (lowercase hex SHA-256)',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateBuildFileUploadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          nextToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateWithBuildsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the template is public or only accessible by the team',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          nextToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          statuses: Schema.optionalKey(
            Schema.Array(TemplateBuildStatusSchema).check(Schema.isUnique()),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TemplateBuildWithTagsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuildsBuildIDStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          buildID: Schema.String,
          logsOffset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          level: Schema.optionalKey(LogLevelSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateBuildInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuildsBuildIDLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          buildID: Schema.String,
          cursor: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          direction: Schema.optionalKey(LogsDirectionSchema),
          level: Schema.optionalKey(LogLevelSchema),
          source: Schema.optionalKey(LogsSourceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateBuildLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTags: t.procedure
    .input(Schema.toStandardSchemaV1(AssignTemplateTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(AssignedTemplateTagsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTags: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTemplateTagsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TemplateTagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          assignmentLimit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(25),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(6))),
          tagsLimit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          tagsCursor: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9._-]*$/),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          sort: Schema.Literals(['latest_desc', 'latest_asc', 'name_asc', 'name_desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('latest_desc')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateTagGroupsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })))
    .output(Schema.toStandardSchemaV1(TemplateTagsCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsExists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          tag: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateTagExistsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsTagAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          tag: Schema.String.annotate({ description: 'Tag name' }),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateTagAssignmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesAliasesAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ alias: Schema.String.annotate({ description: 'Template alias' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateAliasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
