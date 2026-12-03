import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  GetDeleteIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  RelatedResponseSchemaSchema,
} from '../components'

export const getAnnotationLayer = os
  .route({
    method: 'GET',
    path: '/annotation_layer/',
    tags: ['Annotation Layers'],
    description:
      'Get a list of Annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
    successDescription: 'Items from Model',
  })
  .input(z.object({ q: GetListSchemaSchema.exactOptional() }))
  .output(
    z.object({
      count: z
        .number()
        .meta({ description: 'The total record count on the backend' })
        .exactOptional(),
      description_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The description for the column name. Will be translated by babel',
              examples: ['A Nice description for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      ids: z
        .array(z.string())
        .meta({ description: "A list of item ids, useful when you don't know the column id" })
        .exactOptional(),
      label_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The label for the column name. Will be translated by babel',
              examples: ['A Nice label for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
      list_title: z
        .string()
        .meta({
          description: 'A title to render. Will be translated by babel',
          examples: ['List Items'],
        })
        .exactOptional(),
      order_columns: z
        .array(z.string())
        .meta({ description: 'A list of allowed columns to sort' })
        .exactOptional(),
      result: z
        .array(AnnotationLayerRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnnotationLayer = os
  .route({
    method: 'POST',
    path: '/annotation_layer/',
    tags: ['Annotation Layers'],
    description: 'Create an Annotation layer',
    successStatus: 201,
    successDescription: 'Annotation added',
  })
  .input(AnnotationLayerRestApiPostSchema)
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: AnnotationLayerRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnnotationLayer = os
  .route({
    method: 'DELETE',
    path: '/annotation_layer/',
    tags: ['Annotation Layers'],
    description: 'Deletes multiple annotation layers in a bulk operation.',
    successDescription: 'CSS templates bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationLayerInfo = os
  .route({
    method: 'GET',
    path: '/annotation_layer/_info',
    tags: ['Annotation Layers'],
    description: 'Get metadata information about this API resource',
    successDescription: 'Item from Model',
  })
  .input(z.object({ q: GetInfoSchemaSchema.exactOptional() }))
  .output(
    z.object({
      add_columns: z.object({}).exactOptional(),
      edit_columns: z.object({}).exactOptional(),
      filters: z
        .object({
          column_name: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The filter name. Will be translated by babel' })
                  .exactOptional(),
                operator: z
                  .string()
                  .meta({ description: 'The filter operation key to use on list filters' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      permissions: z
        .array(z.string())
        .meta({ description: 'The user permissions for this API resource' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationLayerRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/annotation_layer/related/{column_name}',
    tags: ['Annotation Layers'],
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationLayerPk = os
  .route({
    method: 'GET',
    path: '/annotation_layer/{pk}',
    tags: ['Annotation Layers'],
    description: 'Get an Annotation layer',
    successDescription: 'Item from Model',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: GetItemSchemaSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      description_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The description for the column name. Will be translated by babel',
              examples: ['A Nice description for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      id: z.string().meta({ description: 'The item id' }).exactOptional(),
      label_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The label for the column name. Will be translated by babel',
              examples: ['A Nice label for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      result: AnnotationLayerRestApiGetSchema.exactOptional(),
      show_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
      show_title: z
        .string()
        .meta({
          description: 'A title to render. Will be translated by babel',
          examples: ['Show Item Details'],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnnotationLayerPk = os
  .route({
    method: 'PUT',
    path: '/annotation_layer/{pk}',
    tags: ['Annotation Layers'],
    description: 'Update an Annotation layer',
    successDescription: 'Annotation changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      descr: z
        .string()
        .meta({ description: 'Give a description for this annotation layer' })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(250)
        .meta({ description: 'The annotation layer name' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: AnnotationLayerRestApiPutSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnnotationLayerPk = os
  .route({
    method: 'DELETE',
    path: '/annotation_layer/{pk}',
    tags: ['Annotation Layers'],
    description: 'Delete Annotation layer',
    successDescription: 'Item deleted',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationLayerPkAnnotation = os
  .route({
    method: 'GET',
    path: '/annotation_layer/{pk}/annotation/',
    tags: ['Annotation Layers'],
    description:
      'Get a list of Annotation layers, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
    successDescription: 'Items from Annotations',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: GetListSchemaSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z
        .number()
        .meta({ description: 'The total record count on the backend' })
        .exactOptional(),
      ids: z.array(z.string()).meta({ description: 'A list of annotation ids' }).exactOptional(),
      result: z
        .array(AnnotationRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnnotationLayerPkAnnotation = os
  .route({
    method: 'POST',
    path: '/annotation_layer/{pk}/annotation/',
    tags: ['Annotation Layers'],
    description: 'Create an Annotation layer',
    successStatus: 201,
    successDescription: 'Annotation added',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      end_dttm: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The annotation end date time' })
        .exactOptional(),
      json_metadata: z.string().nullable().meta({ description: 'JSON metadata' }).exactOptional(),
      long_descr: z.string().nullable().meta({ description: 'A long description' }).exactOptional(),
      short_descr: z
        .string()
        .min(1)
        .max(500)
        .meta({ description: 'A short description' })
        .exactOptional(),
      start_dttm: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The annotation start date time' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: AnnotationRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnnotationLayerPkAnnotation = os
  .route({
    method: 'DELETE',
    path: '/annotation_layer/{pk}/annotation/',
    tags: ['Annotation Layers'],
    description: 'Deletes multiple annotation in a bulk operation.',
    successDescription: 'Annotations bulk delete',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: GetDeleteIdsSchemaSchema.exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnotationLayerPkAnnotationAnnotationId = os
  .route({
    method: 'GET',
    path: '/annotation_layer/{pk}/annotation/{annotation_id}',
    tags: ['Annotation Layers'],
    description: 'Get an Annotation layer',
    successDescription: 'Item from Model',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      annotation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      q: GetItemSchemaSchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.string().meta({ description: 'The item id' }).exactOptional(),
      result: AnnotationRestApiGetSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnnotationLayerPkAnnotationAnnotationId = os
  .route({
    method: 'PUT',
    path: '/annotation_layer/{pk}/annotation/{annotation_id}',
    tags: ['Annotation Layers'],
    description: 'Update an Annotation layer',
    successDescription: 'Annotation changed',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      annotation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      end_dttm: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The annotation end date time' })
        .exactOptional(),
      json_metadata: z.string().meta({ description: 'JSON metadata' }).exactOptional(),
      long_descr: z.string().meta({ description: 'A long description' }).exactOptional(),
      short_descr: z
        .string()
        .min(1)
        .max(500)
        .meta({ description: 'A short description' })
        .exactOptional(),
      start_dttm: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The annotation start date time' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: AnnotationRestApiPutSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnnotationLayerPkAnnotationAnnotationId = os
  .route({
    method: 'DELETE',
    path: '/annotation_layer/{pk}/annotation/{annotation_id}',
    tags: ['Annotation Layers'],
    description: 'Delete Annotation layer',
    successDescription: 'Item deleted',
  })
  .input(
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      annotation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
