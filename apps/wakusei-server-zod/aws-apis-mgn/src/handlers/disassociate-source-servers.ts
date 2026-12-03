import { os } from '@orpc/server'
import * as z from 'zod'
import { DisassociateSourceServersResponseSchema, SourceServerIDSchema } from '../components'

export const postDisassociateSourceServers = os
  .route({
    method: 'POST',
    path: '/DisassociateSourceServers',
    description: 'Disassociate source servers from application.',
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
  .output(DisassociateSourceServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
