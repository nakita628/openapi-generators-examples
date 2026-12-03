import { os } from '@orpc/server'
import * as z from 'zod'
import { ProxyCheckSchema } from '../components'

export const postProxyChecks = os
  .route({
    method: 'POST',
    path: '/proxy_checks',
    tags: ['Proxy Checks'],
    summary: 'Verify the proxy configuration for your domain',
    description:
      "This endpoint can be used to validate that a proxy-enabled domain is operational.\nIt tries to verify that the proxy URL provided in the parameters maps to a functional proxy that can reach the Clerk Frontend API.\n\nYou can use this endpoint before you set a proxy URL for a domain. This way you can ensure that switching to proxy-based\nconfiguration will not lead to downtime for your instance.\n\nThe `proxy_url` parameter allows for testing proxy configurations for domains that don't have a proxy URL yet, or operate on\na different proxy URL than the one provided. It can also be used to re-validate a domain that is already configured to work with a proxy.",
    successDescription:
      "Health check information about a domain's proxy configuration validation attempt.",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
