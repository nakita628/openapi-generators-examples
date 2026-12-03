import { os } from '@orpc/server'
import * as v from 'valibot'
import { DisassociateDomainResponseSchema } from '../components'

export const postDisassociateDomain = os
  .route({
    method: 'POST',
    path: '/disassociateDomain',
    description:
      'Disassociates a domain from Amazon WorkLink. End users lose the ability to access the domain with Amazon WorkLink. ',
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
  .output(DisassociateDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
