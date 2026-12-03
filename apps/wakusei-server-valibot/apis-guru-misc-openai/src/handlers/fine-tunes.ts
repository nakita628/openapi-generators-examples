import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateFineTuneRequestSchema,
  FineTuneSchema,
  ListFineTuneEventsResponseSchema,
  ListFineTunesResponseSchema,
} from '../components'

export const getFineTunes = os
  .route({
    method: 'GET',
    path: '/fine-tunes',
    tags: ['OpenAI'],
    summary: "List your organization's fine-tuning jobs\n",
  })
  .output(ListFineTunesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFineTunes = os
  .route({
    method: 'POST',
    path: '/fine-tunes',
    tags: ['OpenAI'],
    summary:
      'Creates a job that fine-tunes a specified model from a given dataset.\n\nResponse includes details of the enqueued job including job status and the name of the fine-tuned models once complete.\n\n[Learn more about Fine-tuning](/docs/guides/fine-tuning)\n',
  })
  .input(CreateFineTuneRequestSchema)
  .output(FineTuneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFineTunesFineTuneId = os
  .route({
    method: 'GET',
    path: '/fine-tunes/{fine_tune_id}',
    tags: ['OpenAI'],
    summary:
      'Gets info about the fine-tune job.\n\n[Learn more about Fine-tuning](/docs/guides/fine-tuning)\n',
  })
  .input(
    v.object({
      fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
    }),
  )
  .output(FineTuneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFineTunesFineTuneIdCancel = os
  .route({
    method: 'POST',
    path: '/fine-tunes/{fine_tune_id}/cancel',
    tags: ['OpenAI'],
    summary: 'Immediately cancel a fine-tune job.\n',
  })
  .input(
    v.object({
      fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
    }),
  )
  .output(FineTuneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFineTunesFineTuneIdEvents = os
  .route({
    method: 'GET',
    path: '/fine-tunes/{fine_tune_id}/events',
    tags: ['OpenAI'],
    summary: 'Get fine-grained status updates for a fine-tune job.\n',
  })
  .input(
    v.object({
      fine_tune_id: v.pipe(v.string(), v.metadata({ examples: ['ft-AF1WoRqd3aJAHsqc9NY7iL8F'] })),
      stream: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(ListFineTuneEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
