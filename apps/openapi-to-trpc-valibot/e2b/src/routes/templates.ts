import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        templateID: v.string(),
        hash: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{64}$/)),
          v.description('Hash of the files (lowercase hex SHA-256)'),
        ),
      }),
    )
    .output(TemplateBuildFileUploadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          teamID: v.pipe(
            v.string(),
            v.description('Identifier of the team, as its UUID or its public project ID (prj_)'),
          ),
        }),
      ),
    )
    .output(v.array(TemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateID: t.procedure
    .input(
      v.object({
        templateID: v.string(),
        nextToken: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          100,
        ),
      }),
    )
    .output(TemplateWithBuildsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateID: t.procedure
    .input(v.object({ templateID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateID: t.procedure
    .input(
      v.object({
        templateID: v.string(),
        public: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the template is public or only accessible by the team'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuilds: t.procedure
    .input(
      v.object({
        templateID: v.string(),
        nextToken: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          100,
        ),
        statuses: v.optional(
          v.pipe(
            v.array(TemplateBuildStatusSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags: v.optional(v.pipe(v.array(v.string()), v.maxLength(100))),
      }),
    )
    .output(v.array(TemplateBuildWithTagsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuildsBuildIDStatus: t.procedure
    .input(
      v.object({
        templateID: v.string(),
        buildID: v.string(),
        logsOffset: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(100),
          ),
          100,
        ),
        level: v.optional(LogLevelSchema),
      }),
    )
    .output(TemplateBuildInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuildsBuildIDLogs: t.procedure
    .input(
      v.object({
        templateID: v.string(),
        buildID: v.string(),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(100),
          ),
          100,
        ),
        direction: v.optional(LogsDirectionSchema),
        level: v.optional(LogLevelSchema),
        source: v.optional(LogsSourceSchema),
      }),
    )
    .output(TemplateBuildLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesTags: t.procedure
    .input(AssignTemplateTagsRequestSchema)
    .output(AssignedTemplateTagsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTags: t.procedure.input(DeleteTemplateTagsRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTemplatesTemplateIDTags: t.procedure
    .input(v.object({ templateID: v.string() }))
    .output(v.array(TemplateTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsGroups: t.procedure
    .input(
      v.object({
        templateID: v.string(),
        assignmentLimit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(25),
          ),
          6,
        ),
        tagsLimit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          25,
        ),
        tagsCursor: v.optional(v.string()),
        search: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9._-]*$/), v.maxCodePoints(64))),
        sort: v.optional(
          v.picklist(['latest_desc', 'latest_asc', 'name_asc', 'name_desc']),
          'latest_desc',
        ),
      }),
    )
    .output(TemplateTagGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsCount: t.procedure
    .input(v.object({ templateID: v.string() }))
    .output(TemplateTagsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsExists: t.procedure
    .input(v.object({ templateID: v.string(), tag: v.pipe(v.string(), v.minCodePoints(1)) }))
    .output(TemplateTagExistsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsTagAssignments: t.procedure
    .input(
      v.object({
        templateID: v.string(),
        tag: v.pipe(v.string(), v.description('Tag name')),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          50,
        ),
      }),
    )
    .output(TemplateTagAssignmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesAliasesAlias: t.procedure
    .input(v.object({ alias: v.pipe(v.string(), v.description('Template alias')) }))
    .output(TemplateAliasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
