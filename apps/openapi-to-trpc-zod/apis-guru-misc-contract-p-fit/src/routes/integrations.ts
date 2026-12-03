import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IntegrationModelGetSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIntegrations: t.procedure.input(IntegrationModelGetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIntegrationsIntegrationId: t.procedure
    .input(z.object({ integration_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsIntegrationId: t.procedure
    .input(z.object({ integration_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsIntegrationId: t.procedure
    .input(
      z.object({
        integration_id: z.string(),
        type: z
          .enum(['webhook', 'dropbox', 'office365', 'email', 'imap', 'sftp', 'smtp', 'service_bus'])
          .meta({ examples: ['webhook'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsIntegrationIdActivate: t.procedure
    .input(z.object({ integration_id: z.string(), secret: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
