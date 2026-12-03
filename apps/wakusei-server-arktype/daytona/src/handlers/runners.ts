import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateRunnerResponseSchema,
  CreateRunnerSchema,
  RunnerFullSchema,
  RunnerHealthcheckSchema,
  RunnerSchema,
  RunnerSnapshotDtoSchema,
} from '../components'

export const getRunners = os
  .route({ method: 'GET', path: '/runners', tags: ['runners'], summary: 'List all runners' })
  .input(type({ 'regionId?': type('string') }))
  .output(type(RunnerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRunners = os
  .route({
    method: 'POST',
    path: '/runners',
    tags: ['runners'],
    summary: 'Create runner',
    successStatus: 201,
  })
  .input(CreateRunnerSchema)
  .output(CreateRunnerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRunnersMe = os
  .route({
    method: 'GET',
    path: '/runners/me',
    tags: ['runners'],
    summary: 'Get info for authenticated runner',
    successDescription: 'Runner info',
  })
  .output(RunnerFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRunnersBySandboxSandboxId = os
  .route({
    method: 'GET',
    path: '/runners/by-sandbox/{sandboxId}',
    tags: ['runners'],
    summary: 'Get runner by sandbox ID',
  })
  .input(type({ sandboxId: type('string') }))
  .output(RunnerFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRunnersBySnapshotRef = os
  .route({
    method: 'GET',
    path: '/runners/by-snapshot-ref',
    tags: ['runners'],
    summary: 'Get runners by snapshot ref',
  })
  .input(type({ ref: type('string') }))
  .output(type(RunnerSnapshotDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRunnersId = os
  .route({ method: 'GET', path: '/runners/{id}', tags: ['runners'], summary: 'Get runner by ID' })
  .input(type({ id: type('string') }))
  .output(RunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRunnersId = os
  .route({
    method: 'DELETE',
    path: '/runners/{id}',
    tags: ['runners'],
    summary: 'Delete runner',
    successStatus: 204,
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRunnersIdFull = os
  .route({
    method: 'GET',
    path: '/runners/{id}/full',
    tags: ['runners'],
    summary: 'Get runner by ID',
  })
  .input(type({ id: type('string') }))
  .output(RunnerFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRunnersIdScheduling = os
  .route({
    method: 'PATCH',
    path: '/runners/{id}/scheduling',
    tags: ['runners'],
    summary: 'Update runner scheduling status',
  })
  .input(type({ id: type('string') }))
  .output(RunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRunnersIdDraining = os
  .route({
    method: 'PATCH',
    path: '/runners/{id}/draining',
    tags: ['runners'],
    summary: 'Update runner draining status',
  })
  .input(type({ id: type('string') }))
  .output(RunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRunnersHealthcheck = os
  .route({
    method: 'POST',
    path: '/runners/healthcheck',
    tags: ['runners'],
    summary: 'Runner healthcheck',
    description:
      'Endpoint for version 2 runners to send healthcheck and metrics. Updates lastChecked timestamp and runner metrics.',
    successDescription: 'Healthcheck received',
  })
  .input(RunnerHealthcheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
