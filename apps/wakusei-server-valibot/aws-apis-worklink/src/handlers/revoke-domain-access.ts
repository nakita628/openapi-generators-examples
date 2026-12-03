import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
      DomainName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(253),
        ),
        v.description('The name of the domain.'),
      ),
    }),
  )
  .output(RevokeDomainAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
