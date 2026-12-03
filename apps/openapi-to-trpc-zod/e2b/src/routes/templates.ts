import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        templateID: z.string(),
        hash: z
          .string()
          .regex(/^[0-9a-f]{64}$/)
          .meta({ description: 'Hash of the files (lowercase hex SHA-256)' }),
      }),
    )
    .output(TemplateBuildFileUploadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplates: t.procedure
    .input(
      z.object({
        teamID: z
          .string()
          .meta({
            description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(TemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateID: t.procedure
    .input(
      z.object({
        templateID: z.string(),
        nextToken: z.string().exactOptional(),
        limit: z.int32().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(TemplateWithBuildsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesTemplateID: t.procedure
    .input(z.object({ templateID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTemplatesTemplateID: t.procedure
    .input(
      z.object({
        templateID: z.string(),
        public: z
          .boolean()
          .meta({ description: 'Whether the template is public or only accessible by the team' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuilds: t.procedure
    .input(
      z.object({
        templateID: z.string(),
        nextToken: z.string().exactOptional(),
        limit: z.int32().min(1).max(100).default(100).exactOptional(),
        statuses: z
          .array(TemplateBuildStatusSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags: z.array(z.string()).max(100).exactOptional(),
      }),
    )
    .output(z.array(TemplateBuildWithTagsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuildsBuildIDStatus: t.procedure
    .input(
      z.object({
        templateID: z.string(),
        buildID: z.string(),
        logsOffset: z.int32().min(0).default(0).exactOptional(),
        limit: z.int32().min(0).max(100).default(100).exactOptional(),
        level: LogLevelSchema.exactOptional(),
      }),
    )
    .output(TemplateBuildInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDBuildsBuildIDLogs: t.procedure
    .input(
      z.object({
        templateID: z.string(),
        buildID: z.string(),
        cursor: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        limit: z.int32().min(0).max(100).default(100).exactOptional(),
        direction: LogsDirectionSchema.exactOptional(),
        level: LogLevelSchema.exactOptional(),
        source: LogsSourceSchema.exactOptional(),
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
    .input(z.object({ templateID: z.string() }))
    .output(z.array(TemplateTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsGroups: t.procedure
    .input(
      z.object({
        templateID: z.string(),
        assignmentLimit: z.int32().min(1).max(25).default(6).exactOptional(),
        tagsLimit: z.int32().min(1).max(100).default(25).exactOptional(),
        tagsCursor: z.string().exactOptional(),
        search: z
          .string()
          .regex(/^[a-z0-9._-]*$/)
          .max(64)
          .exactOptional(),
        sort: z
          .enum(['latest_desc', 'latest_asc', 'name_asc', 'name_desc'])
          .default('latest_desc')
          .exactOptional(),
      }),
    )
    .output(TemplateTagGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsCount: t.procedure
    .input(z.object({ templateID: z.string() }))
    .output(TemplateTagsCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsExists: t.procedure
    .input(z.object({ templateID: z.string(), tag: z.string().min(1) }))
    .output(TemplateTagExistsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesTemplateIDTagsTagAssignments: t.procedure
    .input(
      z.object({
        templateID: z.string(),
        tag: z.string().meta({ description: 'Tag name' }),
        cursor: z.string().exactOptional(),
        limit: z.int32().min(1).max(100).default(50).exactOptional(),
      }),
    )
    .output(TemplateTagAssignmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesAliasesAlias: t.procedure
    .input(z.object({ alias: z.string().meta({ description: 'Template alias' }) }))
    .output(TemplateAliasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
