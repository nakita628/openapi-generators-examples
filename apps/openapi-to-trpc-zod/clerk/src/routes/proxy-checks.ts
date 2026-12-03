import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProxyCheckSchema } from '../components'

const t = initTRPC.create()

export const proxyChecksRouter = t.router({
  postProxyChecks: t.procedure
    .input(
      z.object({
        domain_id: z
          .string()
          .meta({ description: 'The ID of the domain that will be updated.' })
          .exactOptional(),
        proxy_url: z
          .string()
          .meta({
            description:
              'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
          })
          .exactOptional(),
      }),
    )
    .output(ProxyCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
