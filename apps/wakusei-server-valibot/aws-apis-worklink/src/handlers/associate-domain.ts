import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The Amazon Resource Name (ARN) of the fleet.'),
      ),
      DomainName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(253),
        ),
        v.description('The fully qualified domain name (FQDN).'),
      ),
      DisplayName: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('The name to display.')),
      ),
      AcmCertificateArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/,
          ),
        ),
        v.description(
          'The ARN of an issued ACM certificate that is valid for the domain being associated.',
        ),
      ),
    }),
  )
  .output(AssociateDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
