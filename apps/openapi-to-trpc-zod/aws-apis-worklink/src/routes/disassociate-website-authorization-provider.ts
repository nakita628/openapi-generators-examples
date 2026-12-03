import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DisassociateWebsiteAuthorizationProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const disassociateWebsiteAuthorizationProviderRouter = t.router({
  postDisassociateWebsiteAuthorizationProvider: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
