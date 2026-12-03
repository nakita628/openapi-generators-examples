import { os } from '@orpc/server'
import * as z from 'zod'
import { ApplicationIDSchema, DisassociateApplicationsResponseSchema } from '../components'

export const postDisassociateApplications = os
  .route({
    method: 'POST',
    path: '/DisassociateApplications',
    description: 'Disassociate applications from wave.',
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
  .output(DisassociateApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
