import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConcurrencyGroupSchema } from '../components'

export const getConcurrencyGroupsList = os
  .route({
    method: 'GET',
    path: '/concurrency_groups/list',
    tags: ['concurrencyGroups'],
    summary: 'List all concurrency groups',
    successDescription: 'all concurrency groups',
  })
  .output(type(ConcurrencyGroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConcurrencyGroupsPruneConcurrencyId = os
  .route({
    method: 'DELETE',
    path: '/concurrency_groups/prune/{concurrency_id}',
    tags: ['concurrencyGroups'],
    summary: 'Delete concurrency group',
    successDescription: 'concurrency group removed',
  })
  .input(type({ concurrency_id: type('string') }))
  .output(type({}))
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
  .input(type({ id: type('string.uuid') }))
  .output(type('string'))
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
  .input(type({ id: type('string.uuid') }))
  .output(
    type(
      type({
        key: 'string',
        'deferred_from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
          ),
        'released_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
          ),
      }),
    ).or('null'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
