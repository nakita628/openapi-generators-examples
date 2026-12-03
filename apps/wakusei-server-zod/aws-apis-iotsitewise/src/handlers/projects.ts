import { os } from '@orpc/server'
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

export const postProjectsProjectIdAssetsAssociate = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/assets/associate',
    description: 'Associates a group (batch) of assets with an IoT SiteWise Monitor project.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdAssetsDisassociate = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/assets/disassociate',
    description: 'Disassociates a group (batch) of assets from an IoT SiteWise Monitor project.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
  .route({
    method: 'POST',
    path: '/projects',
    description:
      "<p>Creates a project in the specified portal.</p> <note> <p>Make sure that the project name and description don't contain confidential information.</p> </note>",
    successStatus: 201,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}',
    description: 'Retrieves information about a project.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      projectId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
    }),
  )
  .output(DescribeProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectId = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}',
    description: 'Updates an IoT SiteWise Monitor project.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}',
    description: 'Deletes a project from IoT SiteWise Monitor.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdAssets = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/assets',
    description:
      'Retrieves a paginated list of assets associated with an IoT SiteWise Monitor project.',
    successDescription: 'Success',
  })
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
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListProjectAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
