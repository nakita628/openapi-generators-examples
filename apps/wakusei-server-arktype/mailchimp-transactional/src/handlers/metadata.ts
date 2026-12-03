import { os } from '@orpc/server'
import {
  MetadataAddRequestSchema,
  MetadataDeleteRequestSchema,
  MetadataListRequestSchema,
  MetadataListResponseSchema,
  MetadataResponseDataSchema,
  MetadataUpdateRequestSchema,
} from '../components'

export const postMetadataList = os
  .route({
    method: 'POST',
    path: '/metadata/list',
    tags: ['Metadata'],
    summary: 'List custom metadata fields',
    description: 'Get the list of custom metadata fields indexed for the account',
    successDescription: 'Success',
  })
  .input(MetadataListRequestSchema)
  .output(MetadataListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataAdd = os
  .route({
    method: 'POST',
    path: '/metadata/add',
    tags: ['Metadata'],
    summary: 'Add custom metadata field',
    description: 'Add a new custom metadata field to be indexed for the account',
    successDescription: 'Success',
  })
  .input(MetadataAddRequestSchema)
  .output(MetadataResponseDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataUpdate = os
  .route({
    method: 'POST',
    path: '/metadata/update',
    tags: ['Metadata'],
    summary: 'Update custom metadata field',
    description: 'Update an existing custom metadata field',
    successDescription: 'Success',
  })
  .input(MetadataUpdateRequestSchema)
  .output(MetadataResponseDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetadataDelete = os
  .route({
    method: 'POST',
    path: '/metadata/delete',
    tags: ['Metadata'],
    summary: 'Delete custom metadata field',
    description:
      'Delete an existing custom metadata field. Deletion is not instantaneous, and /metadata/list will continue to return the field until the asynchronous deletion process is complete.',
    successDescription: 'Success',
  })
  .input(MetadataDeleteRequestSchema)
  .output(MetadataResponseDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
