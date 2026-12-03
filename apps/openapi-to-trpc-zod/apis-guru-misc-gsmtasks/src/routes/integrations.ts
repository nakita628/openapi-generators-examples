import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IntegrationRequestSchema } from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  postIntegrations: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url(),
        id: z.uuid().meta({ readOnly: true }),
        name: z.string().max(200),
        notes: z.string().exactOptional(),
        user: z.url().meta({ readOnly: true }),
      }),
    )
    .output(IntegrationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
