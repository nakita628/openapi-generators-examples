import { os } from '@orpc/server'
import * as z from 'zod'
import { RestoreDomainAccessResponseSchema } from '../components'

export const postRestoreDomainAccess = os
  .route({
    method: 'POST',
    path: '/restoreDomainAccess',
    description: 'Moves a domain to ACTIVE status if it was in the INACTIVE status.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .min(1)
        .max(253)
        .meta({ description: 'The name of the domain.' }),
    }),
  )
  .output(RestoreDomainAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
