import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteWorldTemplateResponseSchema } from '../components'

export const postDeleteWorldTemplate = os
  .route({
    method: 'POST',
    path: '/deleteWorldTemplate',
    description: 'Deletes a world template.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      template: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({
          description: 'The Amazon Resource Name (arn) of the world template you want to delete.',
        }),
    }),
  )
  .output(DeleteWorldTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
