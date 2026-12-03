import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociateDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const associateDomainRouter = t.router({
  postAssociateDomain: t.procedure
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
          .regex(
            /arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/,
          )
          .meta({
            description:
              'The ARN of an issued ACM certificate that is valid for the domain being associated.',
          }),
      }),
    )
    .output(AssociateDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
