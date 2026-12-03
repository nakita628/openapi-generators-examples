import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateImportRequestSchema,
  CreateImportResponseSchema,
  GetImportResponseSchema,
  ListImportsResponseSchema,
} from '../components'

export const getImports = os
  .route({
    method: 'GET',
    path: '/imports',
    tags: ['Imports'],
    summary: 'Get import',
    description: 'Gets an import',
    successDescription: 'Successful response',
  })
  .output(ListImportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImports = os
  .route({
    method: 'POST',
    path: '/imports',
    tags: ['Imports'],
    summary: 'Create import',
    description: 'Creates a new import',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateImportRequestSchema)
  .output(CreateImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImportsId = os
  .route({
    method: 'GET',
    path: '/imports/{id}',
    tags: ['Imports'],
    summary: 'Get import',
    description: 'Gets an import',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ writeOnly: true })) }))
  .output(GetImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
