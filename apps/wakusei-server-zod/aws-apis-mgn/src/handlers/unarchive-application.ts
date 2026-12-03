import { os } from '@orpc/server'
import * as z from 'zod'
import { ApplicationSchema } from '../components'

export const postUnarchiveApplication = os
  .route({
    method: 'POST',
    path: '/UnarchiveApplication',
    description: 'Unarchive application.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      applicationID: z
        .string()
        .regex(/^app-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({ description: 'Application ID.' }),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
