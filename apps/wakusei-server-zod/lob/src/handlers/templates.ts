import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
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
    z.object({
      tmpl_id: TmplIdSchema,
      vrsn_id: VrsnIdSchema,
      description: ResourceDescriptionSchema.exactOptional(),
      engine: EngineSchema.exactOptional(),
      required_vars: TemplateRequiredVarsSchema.exactOptional(),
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
  .input(z.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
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
    z.object({
      tmpl_id: TmplIdSchema,
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      'before/after': z
        .intersection(
          z.object({
            before: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              })
              .exactOptional(),
            after: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              })
              .exactOptional(),
          }),
          z.union([z.any(), z.any()]),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      date_created: DateFilterSchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ListSchema,
      z.object({
        data: z
          .array(TemplateVersionSchema)
          .meta({ description: 'list of template versions' })
          .exactOptional(),
      }),
    ),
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
    z.object({
      tmpl_id: TmplIdSchema,
      description: ResourceDescriptionSchema.exactOptional(),
      html: TemplateHtmlSchema,
      engine: EngineSchema.exactOptional(),
      required_vars: TemplateRequiredVarsSchema.exactOptional(),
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
  .input(z.object({ tmpl_id: TmplIdSchema }))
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
    z.object({
      tmpl_id: TmplIdSchema,
      description: ResourceDescriptionSchema.exactOptional(),
      published_version: z
        .intersection(
          z
            .string()
            .meta({
              description:
                "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
            }),
          VrsnIdSchema,
        )
        .exactOptional(),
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
  .input(z.object({ tmpl_id: TmplIdSchema }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      'before/after': z
        .intersection(
          z.object({
            before: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              })
              .exactOptional(),
            after: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              })
              .exactOptional(),
          }),
          z.union([z.any(), z.any()]),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      date_created: DateFilterSchema.exactOptional(),
      metadata: MetadataSchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ListSchema,
      z.object({
        data: z.array(TemplateSchema).meta({ description: 'list of templates' }).exactOptional(),
      }),
    ),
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
