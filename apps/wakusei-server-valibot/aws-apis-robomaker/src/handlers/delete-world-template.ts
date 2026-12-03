import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteWorldTemplateResponseSchema } from '../components'

export const postDeleteWorldTemplate = os
  .route({
    method: 'POST',
    path: '/deleteWorldTemplate',
    description: 'Deletes a world template.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      template: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world template you want to delete.'),
      ),
    }),
  )
  .output(DeleteWorldTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
