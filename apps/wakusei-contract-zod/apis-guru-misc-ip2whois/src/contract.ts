import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: 'Lookup WHOIS information',
      successDescription: 'Get response from IP2WHOIS',
    })
    .input(z.object({ domain: z.string(), key: z.string(), format: z.string().exactOptional() })),
}
