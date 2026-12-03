import { os } from '@orpc/server'
import * as z from 'zod'

export const getDomainDomainname = os
  .route({
    method: 'GET',
    path: '/domain/{domainname}',
    tags: ['Domain'],
    summary: 'Get a Domain',
    description:
      "This endpoint allows you to get the data of a given PhantAuth domain. To use the PhantAuth services, you don't need this endpoint.\nIt is, therefore, mainly used for debug/diagnostic purposes in tenant customization.\n\nDomainname is the fully qualified DNS name of the domain you get (e.g. *phantauth.net* or *phantauth.cf*).",
  })
  .input(z.object({ domainname: z.string() }))
  .output(
    z.object({
      '@id': z
        .string()
        .meta({ description: "The URL of the domain's JSON representation." })
        .exactOptional(),
      logo: z
        .string()
        .meta({
          description:
            'The URL of the domain logo. The image from this address is displayed on the webpage of the domain.',
        })
        .exactOptional(),
      members: z
        .array(z.any())
        .meta({ description: 'The tenants included in a domain.' })
        .exactOptional(),
      name: z.string().meta({ description: 'The displayed domain name.' }).exactOptional(),
      profile: z.string().meta({ description: "The URL of the domain's webpage." }).exactOptional(),
      sub: z
        .string()
        .meta({ description: 'The fully qualified DNS name of the domain (e.g. phantauth.net).' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
