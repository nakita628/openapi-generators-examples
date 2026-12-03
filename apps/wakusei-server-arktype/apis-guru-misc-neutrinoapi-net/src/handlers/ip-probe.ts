import { os } from '@orpc/server'
import { type } from 'arktype'
import { IPProbeResponseSchema } from '../components'

export const getIpProbe = os
  .route({
    method: 'GET',
    path: '/ip-probe',
    tags: ['Security and Networking'],
    summary: 'IP Probe',
    description: 'Execute a realtime network probe against an IPv4 or IPv6 address',
  })
  .input(type({ ip: type('string') }))
  .output(IPProbeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
