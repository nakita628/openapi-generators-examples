import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(25),
        )
        .exactOptional(),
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
  .input(z.object({ call_id: z.string() }))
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
  .input(z.object({ call_id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.array(CallTranscriptTurnSchema))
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
    z.object({
      conversation_ids: z
        .array(z.string())
        .min(1)
        .max(20)
        .meta({ description: 'A list of conversation ids to fetch calls for. Maximum 20.' }),
    }),
  )
  .output(
    z.object({
      type: z
        .string()
        .meta({ examples: ['list'] })
        .exactOptional(),
      data: z
        .array(
          z.intersection(
            CallSchema,
            z.object({
              transcript: z
                .array(z.any())
                .meta({
                  description: 'The call transcript if available, otherwise an empty array.',
                })
                .exactOptional(),
              transcript_status: z
                .string()
                .nullable()
                .meta({ description: 'The status of the transcript if available.' })
                .exactOptional(),
            }),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
