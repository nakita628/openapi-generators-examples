import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(GetExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExperimentsId = os
  .route({
    method: 'DELETE',
    path: '/experiments/{id}',
    description: 'Stops the specified experiment.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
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
    type({
      clientToken: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      experimentTemplateId: type('string')
        .and(/[\S]+/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The ID of the experiment template.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags to apply to the experiment.',
      ),
    }),
  )
  .output(StartExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
