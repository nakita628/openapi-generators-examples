import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      source: v.literal('api'),
      marker: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['created_at', 'updated_at', 'name']), 'updated_at')),
      direction: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      client_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
  .input(v.object({ ai_session_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
