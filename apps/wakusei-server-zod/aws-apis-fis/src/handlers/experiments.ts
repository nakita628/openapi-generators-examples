import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string().regex(/[\S]+/).max(64) }))
  .output(GetExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExperimentsId = os
  .route({
    method: 'DELETE',
    path: '/experiments/{id}',
    description: 'Stops the specified experiment.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string().regex(/[\S]+/).max(64) }))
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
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
    z.object({
      clientToken: z
        .string()
        .regex(/[\S]+/)
        .min(1)
        .max(1024)
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      experimentTemplateId: z
        .string()
        .regex(/[\S]+/)
        .max(64)
        .meta({ description: 'The ID of the experiment template.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'The tags to apply to the experiment.' })
        .exactOptional(),
    }),
  )
  .output(StartExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
