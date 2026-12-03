import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      description: z
        .string()
        .regex(/^[^\x00]*$/)
        .min(0)
        .max(600)
        .meta({ description: 'Application description.' })
        .exactOptional(),
      name: z
        .string()
        .regex(/^[^\s\x00]( *[^\s\x00])*$/)
        .min(1)
        .max(256)
        .meta({ description: 'Application name.' }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'Application tags.' })
        .exactOptional(),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
