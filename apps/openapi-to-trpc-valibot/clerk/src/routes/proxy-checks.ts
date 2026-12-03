import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProxyCheckSchema } from '../components'

const t = initTRPC.create()

export const proxyChecksRouter = t.router({
  postProxyChecks: t.procedure
    .input(
      v.partial(
        v.object({
          domain_id: v.pipe(
            v.string(),
            v.description('The ID of the domain that will be updated.'),
          ),
          proxy_url: v.pipe(
            v.string(),
            v.description(
              'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
            ),
          ),
        }),
      ),
    )
    .output(ProxyCheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
