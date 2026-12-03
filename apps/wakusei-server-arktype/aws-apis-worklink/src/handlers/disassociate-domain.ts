import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      DomainName: type('string')
        .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe('The name of the domain.'),
    }),
  )
  .output(DisassociateDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
