import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DateFilterSchema,
  EngineSchema,
  ListSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
  TemplateDeletionSchema,
  TemplateHtmlSchema,
  TemplateRequiredVarsSchema,
  TemplateSchema,
  TemplateVersionDeletionSchema,
  TemplateVersionSchema,
  TemplateWritableSchema,
  TmplIdSchema,
  VrsnIdSchema,
} from '../components'

export const getTemplatesTmplIdVersionsVrsnId = os
  .route({
    method: 'GET',
    path: '/templates/{tmpl_id}/versions/{vrsn_id}',
    tags: ['Template Versions'],
    summary: 'Retrieve',
    description: 'Retrieves the template version with the given template and version ids.',
    successDescription: 'Returns the template version with the given template and version ids.',
  })
  .input(v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTmplIdVersionsVrsnId = os
  .route({
    method: 'POST',
    path: '/templates/{tmpl_id}/versions/{vrsn_id}',
    tags: ['Template Versions'],
    summary: 'Update',
    description: 'Updates the template version with the given template and version ids.',
    successDescription: 'Returns the template version with the given template and version ids.',
  })
  .input(
    v.object({
      tmpl_id: TmplIdSchema,
      vrsn_id: VrsnIdSchema,
      description: v.optional(ResourceDescriptionSchema),
      engine: v.optional(EngineSchema),
      required_vars: v.optional(TemplateRequiredVarsSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesTmplIdVersionsVrsnId = os
  .route({
    method: 'DELETE',
    path: '/templates/{tmpl_id}/versions/{vrsn_id}',
    tags: ['Template Versions'],
    summary: 'Delete',
    description:
      "Permanently deletes a template version. A template's `published_version` can not be deleted.",
    successDescription: 'Deleted',
  })
  .input(v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
  .output(TemplateVersionDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTmplIdVersions = os
  .route({
    method: 'GET',
    path: '/templates/{tmpl_id}/versions',
    tags: ['Template Versions'],
    summary: 'List',
    description:
      'Returns a list of template versions for the given template ID. The template versions are sorted by creation date, with the most recently created appearing first.\n',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` template versions. Each entry in the array is a separate template version object. The previous and next page of template versions can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more template versions are available beyond the current set of returned results, the `next_url` field will be empty.',
  })
  .input(
    v.object({
      tmpl_id: TmplIdSchema,
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      'before/after': v.optional(
        v.intersect([
          v.partial(
            v.object({
              before: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                ),
              ),
              after: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                ),
              ),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      date_created: v.optional(DateFilterSchema),
    }),
  )
  .output(
    v.intersect([
      ListSchema,
      v.partial(
        v.object({
          data: v.pipe(v.array(TemplateVersionSchema), v.description('list of template versions')),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTmplIdVersions = os
  .route({
    method: 'POST',
    path: '/templates/{tmpl_id}/versions',
    tags: ['Template Versions'],
    summary: 'Create',
    description: 'Creates a new template version attached to the specified template.',
    successDescription: 'Returns the template version with the given template and version ids.',
  })
  .input(
    v.object({
      tmpl_id: TmplIdSchema,
      description: v.optional(ResourceDescriptionSchema),
      html: TemplateHtmlSchema,
      engine: v.optional(EngineSchema),
      required_vars: v.optional(TemplateRequiredVarsSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplatesTmplId = os
  .route({
    method: 'GET',
    path: '/templates/{tmpl_id}',
    tags: ['Templates'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing template. You need only supply the unique template identifier that was returned upon template creation.',
    successDescription: 'Returns a template object',
  })
  .input(v.object({ tmpl_id: TmplIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTmplId = os
  .route({
    method: 'POST',
    path: '/templates/{tmpl_id}',
    tags: ['Templates'],
    summary: 'Update',
    description:
      "Updates the description and/or published version of the template with the given id. To update the template's html, create a new version of the template.",
    successDescription: 'Returns the updated template object',
  })
  .input(
    v.object({
      tmpl_id: TmplIdSchema,
      description: v.optional(ResourceDescriptionSchema),
      published_version: v.optional(
        v.intersect([
          v.pipe(
            v.string(),
            v.description(
              "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
            ),
          ),
          VrsnIdSchema,
        ]),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTemplatesTmplId = os
  .route({
    method: 'DELETE',
    path: '/templates/{tmpl_id}',
    tags: ['Templates'],
    summary: 'Delete',
    description:
      'Permanently deletes a template. Deleting a template also deletes its associated versions. Deleted templates can not be used to create postcard, letter, or check resources.',
    successDescription: 'Deleted',
  })
  .input(v.object({ tmpl_id: TmplIdSchema }))
  .output(TemplateDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/templates',
    tags: ['Templates'],
    summary: 'List',
    description:
      'Returns a list of your templates. The templates are returned sorted by creation date, with the most recently created templates appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` templates. Each entry in the array is a separate template. The previous and next page of templates can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more templates are available beyond the current set of returned results, the `next_url` field will be empty.',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      'before/after': v.optional(
        v.intersect([
          v.partial(
            v.object({
              before: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                ),
              ),
              after: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                ),
              ),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      date_created: v.optional(DateFilterSchema),
      metadata: v.optional(MetadataSchema),
    }),
  )
  .output(
    v.intersect([
      ListSchema,
      v.partial(
        v.object({ data: v.pipe(v.array(TemplateSchema), v.description('list of templates')) }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplates = os
  .route({
    method: 'POST',
    path: '/templates',
    tags: ['Templates'],
    summary: 'Create',
    description:
      'Creates a new template for use with the Print & Mail API. In Live mode, you can only have as many non-deleted templates as allotted in your current <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>. If you attempt to create a template past your limit, you will receive a `403` error. There is no limit in Test mode.',
    successDescription: 'Returns a template object',
  })
  .input(TemplateWritableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
