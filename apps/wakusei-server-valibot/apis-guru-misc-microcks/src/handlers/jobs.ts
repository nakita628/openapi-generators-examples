import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      name: v.optional(v.string()),
    }),
  )
  .output(v.array(ImportJobSchema))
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

export const getJobsId = os
  .route({
    method: 'GET',
    path: '/jobs/{id}',
    tags: ['job'],
    summary: 'Get ImportJob',
    description: 'Retrieve an ImportJob using its identifier',
    successDescription: 'Found ImportJob',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      active: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this ImportJob is active (ie. scheduled for execution)'),
        ),
      ),
      createdDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Creation date for this ImportJob'),
        ),
      ),
      etag: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
          ),
        ),
      ),
      frequency: v.optional(v.pipe(v.string(), v.description('Reserved for future usage'))),
      lastImportDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date last import was done'),
        ),
      ),
      lastImportError: v.optional(
        v.pipe(v.string(), v.description('Error message of last import (if any)')),
      ),
      mainArtifact: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Flag telling if considered as primary or secondary artifact. Default to `true`',
          ),
        ),
      ),
      metadata: v.optional(MetadataSchema),
      name: v.pipe(v.string(), v.description('Unique distinct name of this ImportJob')),
      repositoryDisableSSLValidation: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to disable SSL certificate verification when checking repository'),
        ),
      ),
      repositoryUrl: v.pipe(
        v.string(),
        v.description('URL of mocks and tests repository artifact'),
      ),
      secretRef: v.optional(SecretRefSchema),
      serviceRefs: v.optional(
        v.pipe(
          v.array(ServiceRefSchema),
          v.description('References of Services discovered when checking repository'),
        ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(ImportJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
