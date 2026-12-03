import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateLibraryDtoSchema,
  LibraryResponseDtoSchema,
  LibraryStatsResponseDtoSchema,
  ValidateLibraryResponseDtoSchema,
} from '../components'

export const getLibraries = os
  .route({
    method: 'GET',
    path: '/libraries',
    tags: ['Libraries'],
    summary: 'Retrieve libraries',
    description: 'Retrieve a list of external libraries.',
  })
  .output(type(LibraryResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibraries = os
  .route({
    method: 'POST',
    path: '/libraries',
    tags: ['Libraries'],
    summary: 'Create a library',
    description: 'Create a new external library.',
    successStatus: 201,
  })
  .input(CreateLibraryDtoSchema)
  .output(LibraryResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibrariesId = os
  .route({
    method: 'GET',
    path: '/libraries/{id}',
    tags: ['Libraries'],
    summary: 'Retrieve a library',
    description: 'Retrieve an external library by its ID.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(LibraryResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLibrariesId = os
  .route({
    method: 'PUT',
    path: '/libraries/{id}',
    tags: ['Libraries'],
    summary: 'Update a library',
    description: 'Update an existing external library.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'exclusionPatterns?': type('string[]')
        .and(type('unknown[] <= 128'))
        .describe('Exclusion patterns (max 128)'),
      'importPaths?': type('string[]')
        .and(type('unknown[] <= 128'))
        .describe('Import paths (max 128)'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Library name'),
    }),
  )
  .output(LibraryResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLibrariesId = os
  .route({
    method: 'DELETE',
    path: '/libraries/{id}',
    tags: ['Libraries'],
    summary: 'Delete a library',
    description: 'Delete an external library by its ID.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibrariesIdScan = os
  .route({
    method: 'POST',
    path: '/libraries/{id}/scan',
    tags: ['Libraries'],
    summary: 'Scan a library',
    description: 'Queue a scan for the external library to find and import new assets.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLibrariesIdStatistics = os
  .route({
    method: 'GET',
    path: '/libraries/{id}/statistics',
    tags: ['Libraries'],
    summary: 'Retrieve library statistics',
    description:
      'Retrieve statistics for a specific external library, including number of videos, images, and storage usage.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(LibraryStatsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLibrariesIdValidate = os
  .route({
    method: 'POST',
    path: '/libraries/{id}/validate',
    tags: ['Libraries'],
    summary: 'Validate library settings',
    description: 'Validate the settings of an external library.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'exclusionPatterns?': type('string[]')
        .and(type('unknown[] <= 128'))
        .describe('Exclusion patterns (max 128)'),
      'importPaths?': type('string[]')
        .and(type('unknown[] <= 128'))
        .describe('Import paths to validate (max 128)'),
    }),
  )
  .output(ValidateLibraryResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
