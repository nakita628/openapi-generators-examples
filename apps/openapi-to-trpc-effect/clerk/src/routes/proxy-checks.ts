import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProxyCheckSchema } from '../components'

const t = initTRPC.create()

export const proxyChecksRouter = t.router({
  postProxyChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the domain that will be updated.' }),
          ),
          proxy_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
