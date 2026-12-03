import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetWorldTemplateBodyResponseSchema } from '../components'

export const postGetWorldTemplateBody = os
  .route({
    method: 'POST',
    path: '/getWorldTemplateBody',
    description: 'Gets the world template body.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        template: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (arn) of the world template.'),
        ),
        generationJob: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (arn) of the world generator job.'),
        ),
      }),
    ),
  )
  .output(GetWorldTemplateBodyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
