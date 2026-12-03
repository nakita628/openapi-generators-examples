import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      source: z.literal('api'),
      marker: z.string().exactOptional(),
      sort: z.enum(['created_at', 'updated_at', 'name']).default('updated_at').exactOptional(),
      direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1),
        )
        .default(100)
        .exactOptional(),
      client_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ ai_session_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
