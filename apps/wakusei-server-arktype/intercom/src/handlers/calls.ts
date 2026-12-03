import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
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
  .input(type({ call_id: type('string') }))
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
  .input(type({ call_id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(type(CallTranscriptTurnSchema).array())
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
    type({
      conversation_ids: type('string[]')
        .and(type('1 <= unknown[] <= 20'))
        .describe('A list of conversation ids to fetch calls for. Maximum 20.'),
    }),
  )
  .output(
    type({
      'type?': 'string',
      'data?': type(
        type(CallSchema).and(
          type({
            'transcript?': type('unknown[]').describe(
              'The call transcript if available, otherwise an empty array.',
            ),
            'transcript_status?': type('string | null').describe(
              'The status of the transcript if available.',
            ),
          }),
        ),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
