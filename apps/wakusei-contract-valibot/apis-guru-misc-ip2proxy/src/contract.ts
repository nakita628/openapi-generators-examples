import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: 'Check if an IP address is proxy',
      successDescription: 'Get response from IP2Proxy',
    })
    .input(
      v.object({
        package: v.optional(v.string()),
        ip: v.string(),
        format: v.optional(v.picklist(['json', 'xml'])),
        key: v.string(),
      }),
    ),
}
