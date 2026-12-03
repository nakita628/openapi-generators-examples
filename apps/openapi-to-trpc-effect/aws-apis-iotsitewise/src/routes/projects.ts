import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchAssociateProjectAssetsResponseSchema,
  BatchDisassociateProjectAssetsResponseSchema,
  CreateProjectResponseSchema,
  DeleteProjectResponseSchema,
  DescribeProjectResponseSchema,
  IDSchema,
  ListProjectAssetsResponseSchema,
  TagValueSchema,
  UpdateProjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  postProjectsProjectIdAssetsAssociate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          assetIds: Schema.Array(IDSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({ description: 'The IDs of the assets to be associated to the project.' }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S{36,64}/),
              Schema.makeFilter((input) => [...input].length >= 36, {
                expected: 'a string of at least 36 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchAssociateProjectAssetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdAssetsDisassociate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          assetIds: Schema.Array(IDSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description: 'The IDs of the assets to be disassociated from the project.',
            }),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S{36,64}/),
              Schema.makeFilter((input) => [...input].length >= 36, {
                expected: 'a string of at least 36 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDisassociateProjectAssetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portalId: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ).annotate({ description: 'The ID of the portal in which to create the project.' }),
          projectName: Schema.String.check(
            Schema.isPattern(/[^\u0000-\u001F\u007F]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'A friendly name for the project.' }),
          projectDescription: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^\u0000-\u001F\u007F]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'A description for the project.' }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S{36,64}/),
              Schema.makeFilter((input) => [...input].length >= 36, {
                expected: 'a string of at least 36 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeProjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          projectName: Schema.String.check(
            Schema.isPattern(/[^\u0000-\u001F\u007F]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'A new friendly name for the project.' }),
          projectDescription: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[^\u0000-\u001F\u007F]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'A new description for the project.' }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S{36,64}/),
              Schema.makeFilter((input) => [...input].length >= 36, {
                expected: 'a string of at least 36 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          clientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\S{36,64}/),
              Schema.makeFilter((input) => [...input].length >= 36, {
                expected: 'a string of at least 36 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[A-Za-z0-9+\/=]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProjectAssetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
