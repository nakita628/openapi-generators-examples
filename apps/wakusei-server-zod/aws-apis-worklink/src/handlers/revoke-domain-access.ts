import { os } from '@orpc/server'
import * as z from 'zod'
import { RevokeDomainAccessResponseSchema } from '../components'

export const postRevokeDomainAccess = os
  .route({
    method: 'POST',
    path: '/revokeDomainAccess',
    description: 'Moves a domain to INACTIVE status if it was in the ACTIVE status.',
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
  .output(RevokeDomainAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
