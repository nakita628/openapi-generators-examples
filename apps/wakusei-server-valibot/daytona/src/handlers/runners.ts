import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ regionId: v.optional(v.string()) }))
  .output(v.array(RunnerSchema))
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
  .input(v.object({ sandboxId: v.string() }))
  .output(RunnerFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRunnersBySnapshotRef = os
  .route({
    method: 'GET',
    path: '/runners/by-snapshot-ref',
    tags: ['runners'],
    summary: 'Get runners by snapshot ref',
  })
  .input(v.object({ ref: v.string() }))
  .output(v.array(RunnerSnapshotDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRunnersId = os
  .route({ method: 'GET', path: '/runners/{id}', tags: ['runners'], summary: 'Get runner by ID' })
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRunnersIdFull = os
  .route({
    method: 'GET',
    path: '/runners/{id}/full',
    tags: ['runners'],
    summary: 'Get runner by ID',
  })
  .input(v.object({ id: v.string() }))
  .output(RunnerFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRunnersIdScheduling = os
  .route({
    method: 'PATCH',
    path: '/runners/{id}/scheduling',
    tags: ['runners'],
    summary: 'Update runner scheduling status',
  })
  .input(v.object({ id: v.string() }))
  .output(RunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRunnersIdDraining = os
  .route({
    method: 'PATCH',
    path: '/runners/{id}/draining',
    tags: ['runners'],
    summary: 'Update runner draining status',
  })
  .input(v.object({ id: v.string() }))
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
