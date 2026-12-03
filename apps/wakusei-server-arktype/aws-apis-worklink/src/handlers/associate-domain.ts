import { os } from '@orpc/server'
import { type } from 'arktype'
import { AssociateDomainResponseSchema } from '../components'

export const postAssociateDomain = os
  .route({
    method: 'POST',
    path: '/associateDomain',
    description: 'Specifies a domain to be associated to Amazon WorkLink.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The Amazon Resource Name (ARN) of the fleet.'),
      DomainName: type('string')
        .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe('The fully qualified domain name (FQDN).'),
      'DisplayName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name to display.'),
      AcmCertificateArn: type('string')
        .and(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/)
        .describe(
          'The ARN of an issued ACM certificate that is valid for the domain being associated.',
        ),
    }),
  )
  .output(AssociateDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
