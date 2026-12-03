import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DocumentCreateSchema,
  DocumentMetaSchema,
  DocumentSchema,
  DocumentsSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
} from '../components'

export const getDocumentsTemplates = os
  .route({
    method: 'GET',
    path: '/documents/templates',
    tags: ['Templates'],
    summary: 'List all templates',
    successDescription: 'A list of template documents',
  })
  .input(v.object({ org: v.optional(v.string()), orgID: v.optional(v.string()) }))
  .output(DocumentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsTemplates = os
  .route({
    method: 'POST',
    path: '/documents/templates',
    tags: ['Templates'],
    summary: 'Create a template',
    successStatus: 201,
    successDescription: 'Template created',
  })
  .input(DocumentCreateSchema)
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsTemplatesTemplateID = os
  .route({
    method: 'GET',
    path: '/documents/templates/{templateID}',
    tags: ['Templates'],
    summary: 'Retrieve a template',
    successDescription: 'The template requested',
  })
  .input(v.object({ templateID: v.string() }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDocumentsTemplatesTemplateID = os
  .route({
    method: 'PUT',
    path: '/documents/templates/{templateID}',
    tags: ['Templates'],
    summary: 'Update a template',
    successDescription: 'The newly updated template',
  })
  .input(
    v.object({
      templateID: v.string(),
      content: v.optional(v.object({})),
      meta: v.optional(DocumentMetaSchema),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsTemplatesTemplateID = os
  .route({
    method: 'DELETE',
    path: '/documents/templates/{templateID}',
    tags: ['Templates'],
    summary: 'Delete a template',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(v.object({ templateID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsTemplatesTemplateIDLabels = os
  .route({
    method: 'GET',
    path: '/documents/templates/{templateID}/labels',
    tags: ['Templates'],
    summary: 'List all labels for a template',
    successDescription: 'A list of all labels for a template',
  })
  .input(v.object({ templateID: v.string() }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsTemplatesTemplateIDLabels = os
  .route({
    method: 'POST',
    path: '/documents/templates/{templateID}/labels',
    tags: ['Templates'],
    summary: 'Add a label to a template',
    successStatus: 201,
    successDescription: 'The label added to the template',
  })
  .input(v.object({ templateID: v.string(), labelID: v.optional(v.string()) }))
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsTemplatesTemplateIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/documents/templates/{templateID}/labels/{labelID}',
    tags: ['Templates'],
    summary: 'Delete a label from a template',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(v.object({ templateID: v.string(), labelID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
