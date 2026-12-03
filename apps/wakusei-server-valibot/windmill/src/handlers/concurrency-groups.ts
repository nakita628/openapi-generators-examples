import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConcurrencyGroupSchema } from '../components'

export const getConcurrencyGroupsList = os
  .route({
    method: 'GET',
    path: '/concurrency_groups/list',
    tags: ['concurrencyGroups'],
    summary: 'List all concurrency groups',
    successDescription: 'all concurrency groups',
  })
  .output(v.array(ConcurrencyGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConcurrencyGroupsPruneConcurrencyId = os
  .route({
    method: 'DELETE',
    path: '/concurrency_groups/prune/{concurrency_id}',
    tags: ['concurrencyGroups'],
    summary: 'Delete concurrency group',
    successDescription: 'concurrency group removed',
  })
  .input(v.object({ concurrency_id: v.string() }))
  .output(v.partial(v.object({})))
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.string())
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.nullable(
      v.object({
        key: v.string(),
        deferred_from: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
            ),
          ),
        ),
        released_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
            ),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
