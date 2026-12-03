import { os } from '@orpc/server'
import * as z from 'zod'
import { DisassociateWebsiteAuthorizationProviderResponseSchema } from '../components'

export const postDisassociateWebsiteAuthorizationProvider = os
  .route({
    method: 'POST',
    path: '/disassociateWebsiteAuthorizationProvider',
    description:
      "Disassociates a website authorization provider from a specified fleet. After the disassociation, users can't load any associated websites that require this authorization provider.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      AuthorizationProviderId: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: 'A unique identifier for the authorization provider.' }),
    }),
  )
  .output(DisassociateWebsiteAuthorizationProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
