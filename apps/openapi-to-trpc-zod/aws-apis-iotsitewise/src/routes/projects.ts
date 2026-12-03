import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        assetIds: z
          .array(IDSchema)
          .min(1)
          .max(100)
          .meta({ description: 'The IDs of the assets to be associated to the project.' }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(BatchAssociateProjectAssetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdAssetsDisassociate: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        assetIds: z
          .array(IDSchema)
          .min(1)
          .max(100)
          .meta({ description: 'The IDs of the assets to be disassociated from the project.' }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(BatchDisassociateProjectAssetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      z.object({
        portalId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .meta({ description: 'The ID of the portal in which to create the project.' }),
        projectName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A friendly name for the project.' }),
        projectDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the project.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribeProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectId: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        projectName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A new friendly name for the project.' }),
        projectDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A new description for the project.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeleteProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdAssets: t.procedure
    .input(
      z.object({
        projectId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListProjectAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
