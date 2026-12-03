import { os } from '@orpc/server'
import * as v from 'valibot'
import { CallListSchema, CallSchema, CallTranscriptTurnSchema } from '../components'

export const getCalls = os
  .route({
    method: 'GET',
    path: '/calls',
    tags: ['Calls'],
    summary: 'List all calls',
    description:
      'Retrieve a paginated list of calls.\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'successful',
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
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
    }),
  )
  .output(CallListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallsCallId = os
  .route({
    method: 'GET',
    path: '/calls/{call_id}',
    tags: ['Calls'],
    summary: 'Get a call',
    description:
      'Retrieve a single call by id.\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ call_id: v.string() }))
  .output(CallSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallsCallIdRecording = os
  .route({
    method: 'GET',
    path: '/calls/{call_id}/recording',
    tags: ['Calls'],
    summary: 'Get call recording by call id',
    description:
      "Redirects to a signed URL for the call's recording if it exists.\n\nRequires the `read_conversations` OAuth scope.\n",
  })
  .input(v.object({ call_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallsIdTranscript = os
  .route({
    method: 'GET',
    path: '/calls/{id}/transcript',
    tags: ['Calls'],
    summary: 'Get call transcript by call id',
    description:
      'Returns the transcript for the specified call as a JSON array of turns.\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(v.object({ id: v.string() }))
  .output(v.array(CallTranscriptTurnSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallsSearch = os
  .route({
    method: 'POST',
    path: '/calls/search',
    tags: ['Calls'],
    summary: 'List calls with transcripts',
    description:
      'Retrieve calls by a list of conversation ids and include transcripts when available.\nA maximum of 20 `conversation_ids` can be provided. If none are provided or more than 20 are provided, a 400 error is returned.\n\nRequires the `read_conversations` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(
    v.object({
      conversation_ids: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(20)),
        v.description('A list of conversation ids to fetch calls for. Maximum 20.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        type: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
        data: v.array(
          v.intersect([
            CallSchema,
            v.partial(
              v.object({
                transcript: v.pipe(
                  v.array(v.any()),
                  v.description('The call transcript if available, otherwise an empty array.'),
                ),
                transcript_status: v.pipe(
                  v.nullable(v.string()),
                  v.description('The status of the transcript if available.'),
                ),
              }),
            ),
          ]),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
