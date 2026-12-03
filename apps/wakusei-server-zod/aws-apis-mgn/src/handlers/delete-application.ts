import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteApplicationResponseSchema } from '../components'

export const postDeleteApplication = os
  .route({
    method: 'POST',
    path: '/DeleteApplication',
    description: 'Delete application.',
    successStatus: 204,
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
  .output(DeleteApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
