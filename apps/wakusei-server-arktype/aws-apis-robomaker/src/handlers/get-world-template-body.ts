import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetWorldTemplateBodyResponseSchema } from '../components'

export const postGetWorldTemplateBody = os
  .route({
    method: 'POST',
    path: '/getWorldTemplateBody',
    description: 'Gets the world template body.',
    successDescription: 'Success',
  })
  .input(
    type({
      'template?': type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (arn) of the world template.'),
      'generationJob?': type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (arn) of the world generator job.'),
    }),
  )
  .output(GetWorldTemplateBodyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
