import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetExperimentResponseSchema,
  ListExperimentsResponseSchema,
  StartExperimentResponseSchema,
  StopExperimentResponseSchema,
  TagValueSchema,
} from '../components'

export const getExperimentsId = os
  .route({
    method: 'GET',
    path: '/experiments/{id}',
    description: 'Gets information about the specified experiment.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
  .output(GetExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExperimentsId = os
  .route({
    method: 'DELETE',
    path: '/experiments/{id}',
    description: 'Stops the specified experiment.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)) }))
  .output(StopExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExperiments = os
  .route({
    method: 'GET',
    path: '/experiments',
    description: 'Lists your experiments.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
      ),
    }),
  )
  .output(ListExperimentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExperiments = os
  .route({
    method: 'POST',
    path: '/experiments',
    description: 'Starts running an experiment from the specified experiment template.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/[\S]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
      experimentTemplateId: v.pipe(
        v.pipe(v.string(), v.regex(/[\S]+/), v.maxCodePoints(64)),
        v.description('The ID of the experiment template.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags to apply to the experiment.'),
        ),
      ),
    }),
  )
  .output(StartExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
