import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DocumentTypeModelGetSchema,
  DocumentTypeModelSchema,
  FormatModelGetSchema,
  FormatModelPostSchema,
  LabelModelSchema,
  SectionModelSchema,
  TableModelSchema,
  TagFieldModelGetSchema,
} from '../components'

export const getFormats = os
  .route({
    method: 'GET',
    path: '/formats',
    tags: ['formats'],
    summary: 'Get lists of format',
    description:
      'Return the formats\n\n**Deprecated**: display_name\n**Deprecated**: default_format',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFormats = os
  .route({
    method: 'POST',
    path: '/formats',
    tags: ['formats'],
    summary: 'Create format',
    description:
      'Create an new format\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
    successStatus: 201,
  })
  .input(FormatModelPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatsDocumentTypes = os
  .route({
    method: 'GET',
    path: '/formats/document_types',
    tags: ['formats'],
    summary: 'Get supported document_types',
    description: '**Permission required:** edit_format_settings',
    successDescription: 'Success',
  })
  .output(DocumentTypeModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatsFormatId = os
  .route({
    method: 'GET',
    path: '/formats/{format_id}',
    tags: ['formats'],
    summary: 'Get format attributes',
    description:
      'Return the given format attributes\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings / review',
  })
  .input(v.object({ format_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFormatsFormatId = os
  .route({
    method: 'DELETE',
    path: '/formats/{format_id}',
    tags: ['formats'],
    summary: 'Delete the format',
    description:
      '**WARNING** This will completely remove the documents, this is **not recoverable**\n\n**Permission required:** edit_format_settings',
    successStatus: 204,
  })
  .input(v.object({ format_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFormatsFormatId = os
  .route({
    method: 'PATCH',
    path: '/formats/{format_id}',
    tags: ['formats'],
    summary: 'Update the format',
    description:
      'settings with the given attributes\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
    successDescription: 'Success',
  })
  .input(
    v.object({
      format_id: v.string(),
      display_name: v.optional(v.string()),
      document_types: v.optional(v.array(DocumentTypeModelSchema)),
      labels: v.optional(v.array(LabelModelSchema)),
      name: v.optional(v.string()),
      separators: v.optional(v.optional(v.array(SectionModelSchema), [])),
      table_types: v.optional(v.array(TableModelSchema)),
    }),
  )
  .output(FormatModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatsScopeTagFields = os
  .route({
    method: 'GET',
    path: '/formats/{scope}/tag_fields',
    tags: ['formats'],
    summary: 'Get tags values',
    description:
      'Get the tag fields values bound to the given scope.\n\nScope can be an inbox or a project\n\n\n**Permission required:** edit_format_settings / review',
    successDescription: 'Success',
  })
  .input(v.object({ scope: v.string() }))
  .output(TagFieldModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
