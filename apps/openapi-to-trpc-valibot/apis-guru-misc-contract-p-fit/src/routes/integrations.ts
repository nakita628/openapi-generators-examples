import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ integration_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsIntegrationId: t.procedure
    .input(v.object({ integration_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsIntegrationId: t.procedure
    .input(
      v.object({
        integration_id: v.string(),
        type: v.optional(
          v.pipe(
            v.picklist([
              'webhook',
              'dropbox',
              'office365',
              'email',
              'imap',
              'sftp',
              'smtp',
              'service_bus',
            ]),
            v.metadata({ examples: ['webhook'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsIntegrationIdActivate: t.procedure
    .input(v.object({ integration_id: v.string(), secret: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
