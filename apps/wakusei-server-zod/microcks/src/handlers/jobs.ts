import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CounterSchema,
  ImportJobSchema,
  MetadataSchema,
  SecretRefSchema,
  ServiceRefSchema,
} from '../components'

export const getJobs = os
  .route({
    method: 'GET',
    path: '/jobs',
    tags: ['job'],
    summary: 'Get ImportJobs',
    description: 'Retrieve a list of ImportJobs',
    successDescription: 'List of found ImportJobs',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(z.array(ImportJobSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobs = os
  .route({
    method: 'POST',
    path: '/jobs',
    tags: ['job'],
    summary: 'Create ImportJob',
    description: 'Create a new ImportJob',
    successStatus: 201,
    successDescription: 'Created ImportJob',
  })
  .input(ImportJobSchema)
  .output(ImportJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsId = os
  .route({
    method: 'GET',
    path: '/jobs/{id}',
    tags: ['job'],
    summary: 'Get ImportJob',
    description: 'Retrieve an ImportJob using its identifier',
    successDescription: 'Found ImportJob',
  })
  .input(z.object({ id: z.string() }))
  .output(ImportJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postJobsId = os
  .route({
    method: 'POST',
    path: '/jobs/{id}',
    tags: ['job'],
    summary: 'Update ImportJob',
    description: 'Update an ImportJob',
    successDescription: 'Updated ImportJob',
  })
  .input(
    z.object({
      id: z.string(),
      name: z.string().meta({ description: 'Unique distinct name of this ImportJob' }),
      repositoryUrl: z.string().meta({ description: 'URL of mocks and tests repository artifact' }),
      repositoryDisableSSLValidation: z
        .boolean()
        .meta({
          description: 'Whether to disable SSL certificate verification when checking repository',
        })
        .exactOptional(),
      frequency: z.string().meta({ description: 'Reserved for future usage' }).exactOptional(),
      createdDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Creation date for this ImportJob' })
        .exactOptional(),
      lastImportDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date last import was done' })
        .exactOptional(),
      lastImportError: z
        .string()
        .meta({ description: 'Error message of last import (if any)' })
        .exactOptional(),
      active: z
        .boolean()
        .meta({ description: 'Whether this ImportJob is active (ie. scheduled for execution)' })
        .exactOptional(),
      etag: z
        .string()
        .meta({
          description:
            'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
        })
        .exactOptional(),
      serviceRefs: z
        .array(ServiceRefSchema)
        .meta({ description: 'References of Services discovered when checking repository' })
        .exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      secretRef: SecretRefSchema.exactOptional(),
      mainArtifact: z
        .boolean()
        .meta({
          description:
            'Flag telling if considered as primary or secondary artifact. Default to `true`',
        })
        .exactOptional(),
    }),
  )
  .output(ImportJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteJobsId = os
  .route({
    method: 'DELETE',
    path: '/jobs/{id}',
    tags: ['job'],
    summary: 'Delete ImportJob',
    description: 'Delete an ImportJob',
    successDescription: 'ImportJob deleted',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJobsIdActivate = os
  .route({
    method: 'PUT',
    path: '/jobs/{id}/activate',
    tags: ['job'],
    summary: 'Activate an ImportJob',
    description: 'Make an ImportJob active, so that it is executed',
    successDescription: 'ImportJob is activated',
  })
  .input(z.object({ id: z.string() }))
  .output(ImportJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJobsIdStart = os
  .route({
    method: 'PUT',
    path: '/jobs/{id}/start',
    tags: ['job'],
    summary: 'Start an ImportJob',
    description: 'Starting an ImportJob forces it to immediatly import mock definitions',
    successDescription: 'Started ImportJob',
  })
  .input(z.object({ id: z.string() }))
  .output(ImportJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putJobsIdStop = os
  .route({
    method: 'PUT',
    path: '/jobs/{id}/stop',
    tags: ['job'],
    summary: 'Stop an ImportJob',
    description: "Stopping an ImportJob desactivate it, so that it won't execute at next schedule",
    successDescription: 'Stopped ImportJob',
  })
  .input(z.object({ id: z.string() }))
  .output(ImportJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsCount = os
  .route({
    method: 'GET',
    path: '/jobs/count',
    tags: ['job'],
    summary: 'Get the ImportJobs counter',
    successDescription: 'Number of ImportJobs in datastore',
  })
  .output(CounterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
