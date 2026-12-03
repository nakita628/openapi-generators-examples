import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationSchema, TagValueSchema } from '../components'

export const postCreateApplication = os
  .route({
    method: 'POST',
    path: '/CreateApplication',
    description: 'Create application.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      'description?': type('string')
        .and(/^[^\x00]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
        .describe('Application description.'),
      name: type('string')
        .and(/^[^\s\x00]( *[^\s\x00])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Application name.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Application tags.'),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
