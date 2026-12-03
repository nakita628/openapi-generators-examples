import { os } from '@orpc/server'
import * as z from 'zod'
import { ConcurrencyGroupSchema } from '../components'

export const getConcurrencyGroupsList = os
  .route({
    method: 'GET',
    path: '/concurrency_groups/list',
    tags: ['concurrencyGroups'],
    summary: 'List all concurrency groups',
    successDescription: 'all concurrency groups',
  })
  .output(z.array(ConcurrencyGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConcurrencyGroupsPruneConcurrencyId = os
  .route({
    method: 'DELETE',
    path: '/concurrency_groups/prune/{concurrency_id}',
    tags: ['concurrencyGroups'],
    summary: 'Delete concurrency group',
    successDescription: 'concurrency group removed',
  })
  .input(z.object({ concurrency_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConcurrencyGroupsIdKey = os
  .route({
    method: 'GET',
    path: '/concurrency_groups/{id}/key',
    tags: ['concurrencyGroups'],
    summary: 'Get the concurrency key for a job that has concurrency limits enabled',
    description:
      "Requires read access to the job, the same as reading the run itself. Returns 403 for a workspace member who cannot see the run, and 404 when the caller is not a member of the job's workspace.",
    successDescription: 'concurrency key for given job',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConcurrencyGroupsIdKeyStatus = os
  .route({
    method: 'GET',
    path: '/concurrency_groups/{id}/key_status',
    tags: ['concurrencyGroups'],
    summary: "Get a job's concurrency key and whether its limit held it back",
    description:
      'Requires read access to the job, the same as reading the run itself. Returns null when the job has no concurrency key.',
    successDescription: 'concurrency key and deferral of the given job',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z
      .object({
        key: z.string(),
        deferred_from: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
          })
          .exactOptional(),
        released_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
          })
          .exactOptional(),
      })
      .nullable(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
