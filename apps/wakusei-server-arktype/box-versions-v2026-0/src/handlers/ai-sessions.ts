import { os } from '@orpc/server'
import { type } from 'arktype'
import { AiSessionsSchema } from '../components'

export const getAiSessions = os
  .route({
    method: 'GET',
    path: '/ai_sessions',
    tags: ['AI Sessions'],
    summary: 'List AI sessions',
    description:
      'Returns a marker-paginated list of the AI sessions that the authenticated\nuser can read and that were created through the Box public API. Entries are\nordered by `sort` and `direction`, defaulting to `updated_at` descending so\nthe most recently active session appears first.\n\nThe access token must have both the `ai.readwrite` and `root_readwrite`\nscopes.\n\nA page may contain fewer than `limit` entries while further pages remain.\nTreat a non-null `next_marker` as the only signal that more results exist.',
    successDescription: 'Returns a paginated list of AI sessions.',
  })
  .input(
    type({
      source: type("'api'"),
      'marker?': type('string'),
      'sort?': type("'created_at' | 'updated_at' | 'name'"),
      'direction?': type("'asc' | 'desc'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'client_ids?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(AiSessionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAiSessionsAiSessionId = os
  .route({
    method: 'DELETE',
    path: '/ai_sessions/{ai_session_id}',
    tags: ['AI Sessions'],
    summary: 'Delete AI session',
    description:
      "Deletes an AI session created through the Box public API, together with its\nagent tasks. The session's agent-generated files and uploaded files are\nmoved to the trash. Files attached as sources from elsewhere in Box are not\naffected. Deleting a session does not stop a running task or notify the\nagent.\n\nThe access token must have both the `ai.readwrite` and `root_readwrite`\nscopes.",
    successStatus: 204,
    successDescription: 'Returns an empty response when the AI session was successfully deleted.',
  })
  .input(type({ ai_session_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
