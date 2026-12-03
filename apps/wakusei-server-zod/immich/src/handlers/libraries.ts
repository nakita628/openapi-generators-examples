import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(LibraryResponseDtoSchema))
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
    z.object({
      id: z
        .uuid()
        .regex(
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
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      exclusionPatterns: z
        .array(z.string())
        .max(128)
        .meta({ description: 'Exclusion patterns (max 128)' })
        .exactOptional(),
      importPaths: z
        .array(z.string())
        .max(128)
        .meta({ description: 'Import paths (max 128)' })
        .exactOptional(),
      name: z.string().min(1).meta({ description: 'Library name' }).exactOptional(),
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
    z.object({
      id: z
        .uuid()
        .regex(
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
    z.object({
      id: z
        .uuid()
        .regex(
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
    z.object({
      id: z
        .uuid()
        .regex(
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
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      exclusionPatterns: z
        .array(z.string())
        .max(128)
        .meta({ description: 'Exclusion patterns (max 128)' })
        .exactOptional(),
      importPaths: z
        .array(z.string())
        .max(128)
        .meta({ description: 'Import paths to validate (max 128)' })
        .exactOptional(),
    }),
  )
  .output(ValidateLibraryResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
