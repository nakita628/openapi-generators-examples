import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: 'Check if an IP address is proxy',
      successDescription: 'Get response from IP2Proxy',
    })
    .input(
      z.object({
        package: z.string().exactOptional(),
        ip: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        key: z.string(),
      }),
    ),
}
