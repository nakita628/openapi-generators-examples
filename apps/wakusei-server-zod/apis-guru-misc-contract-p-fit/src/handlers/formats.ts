import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ format_id: z.string() }))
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
  .input(z.object({ format_id: z.string() }))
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
    z.object({
      format_id: z.string(),
      display_name: z.string().exactOptional(),
      document_types: z.array(DocumentTypeModelSchema).exactOptional(),
      labels: z.array(LabelModelSchema).exactOptional(),
      name: z.string().exactOptional(),
      separators: z.array(SectionModelSchema).default([]).exactOptional(),
      table_types: z.array(TableModelSchema).exactOptional(),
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
  .input(z.object({ scope: z.string() }))
  .output(TagFieldModelGetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
