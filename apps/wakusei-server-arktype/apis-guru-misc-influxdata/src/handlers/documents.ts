import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'org?': type('string'), 'orgID?': type('string') }))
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
  .input(type({ templateID: type('string') }))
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
  .input(type({ templateID: type('string'), 'content?': type({}), 'meta?': DocumentMetaSchema }))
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
  .input(type({ templateID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsTemplatesTemplateIDLabels = os
  .route({
    method: 'GET',
    path: '/documents/templates/{templateID}/labels',
    tags: ['Templates'],
    summary: 'List all labels for a template',
    successDescription: 'A list of all labels for a template',
  })
  .input(type({ templateID: type('string') }))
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
  .input(type({ templateID: type('string'), 'labelID?': type('string') }))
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
  .input(type({ templateID: type('string'), labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
