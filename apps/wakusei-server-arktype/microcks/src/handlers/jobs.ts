import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string'),
    }),
  )
  .output(type(ImportJobSchema).array())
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      name: type('string').describe('Unique distinct name of this ImportJob'),
      repositoryUrl: type('string').describe('URL of mocks and tests repository artifact'),
      'repositoryDisableSSLValidation?': type('boolean').describe(
        'Whether to disable SSL certificate verification when checking repository',
      ),
      'frequency?': type('string').describe('Reserved for future usage'),
      'createdDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Creation date for this ImportJob'),
      'lastImportDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date last import was done'),
      'lastImportError?': type('string').describe('Error message of last import (if any)'),
      'active?': type('boolean').describe(
        'Whether this ImportJob is active (ie. scheduled for execution)',
      ),
      'etag?': type('string').describe(
        'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
      ),
      'serviceRefs?': type(ServiceRefSchema)
        .array()
        .describe('References of Services discovered when checking repository'),
      'metadata?': MetadataSchema,
      'secretRef?': SecretRefSchema,
      'mainArtifact?': type('boolean').describe(
        'Flag telling if considered as primary or secondary artifact. Default to `true`',
      ),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
