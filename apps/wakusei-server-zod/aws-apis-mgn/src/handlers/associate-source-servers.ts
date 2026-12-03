import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociateSourceServersResponseSchema, SourceServerIDSchema } from '../components'

export const postAssociateSourceServers = os
  .route({
    method: 'POST',
    path: '/AssociateSourceServers',
    description: 'Associate source servers to application.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      applicationID: z
        .string()
        .regex(/^app-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({ description: 'Application ID.' }),
      sourceServerIDs: z
        .array(SourceServerIDSchema)
        .min(1)
        .max(50)
        .meta({ description: 'Source server IDs list.' }),
    }),
  )
  .output(AssociateSourceServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
