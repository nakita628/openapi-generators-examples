import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      projectId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      assetIds: v.pipe(
        v.pipe(v.array(IDSchema), v.minLength(1), v.maxLength(100)),
        v.description('The IDs of the assets to be associated to the project.'),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ),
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
    v.object({
      projectId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      assetIds: v.pipe(
        v.pipe(v.array(IDSchema), v.minLength(1), v.maxLength(100)),
        v.description('The IDs of the assets to be disassociated from the project.'),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ),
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
    v.object({
      portalId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        v.description('The ID of the portal in which to create the project.'),
      ),
      projectName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('A friendly name for the project.'),
      ),
      projectDescription: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          v.description('A description for the project.'),
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of key-value pairs that contain metadata for the project. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ),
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
    v.object({
      projectId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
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
    v.object({
      projectId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      projectName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('A new friendly name for the project.'),
      ),
      projectDescription: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
          v.description('A new description for the project.'),
        ),
      ),
      clientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
          v.description(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        ),
      ),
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
    v.object({
      projectId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      clientToken: v.optional(
        v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
      ),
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
    v.object({
      projectId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListProjectAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
