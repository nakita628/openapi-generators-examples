import { os } from '@orpc/server'
import * as z from 'zod'
import { ApplicationIDSchema, AssociateApplicationsResponseSchema } from '../components'

export const postAssociateApplications = os
  .route({
    method: 'POST',
    path: '/AssociateApplications',
    description: 'Associate applications to wave.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      applicationIDs: z
        .array(ApplicationIDSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Application IDs list.' }),
      waveID: z
        .string()
        .regex(/^wave-[0-9a-zA-Z]{17}$/)
        .length(22)
        .meta({ description: 'Wave ID.' }),
    }),
  )
  .output(AssociateApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
