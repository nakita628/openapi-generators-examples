import { os } from '@orpc/server'
import * as z from 'zod'
import { GetWorldTemplateBodyResponseSchema } from '../components'

export const postGetWorldTemplateBody = os
  .route({
    method: 'POST',
    path: '/getWorldTemplateBody',
    description: 'Gets the world template body.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      template: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (arn) of the world template.' })
        .exactOptional(),
      generationJob: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (arn) of the world generator job.' })
        .exactOptional(),
    }),
  )
  .output(GetWorldTemplateBodyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
