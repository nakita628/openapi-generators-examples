import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z
        .string()
        .min(20)
        .max(2048)
        .meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .min(1)
        .max(253)
        .meta({ description: 'The fully qualified domain name (FQDN).' }),
      DisplayName: z
        .string()
        .max(100)
        .meta({ description: 'The name to display.' })
        .exactOptional(),
      AcmCertificateArn: z
        .string()
        .regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/)
        .meta({
          description:
            'The ARN of an issued ACM certificate that is valid for the domain being associated.',
        }),
    }),
  )
  .output(AssociateDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
