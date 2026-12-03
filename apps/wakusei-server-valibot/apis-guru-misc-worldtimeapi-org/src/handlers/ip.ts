import { os } from '@orpc/server'
import * as v from 'valibot'
import { DateTimeJsonResponseSchema } from '../components'

export const getIp = os
  .route({
    method: 'GET',
    path: '/ip',
    summary:
      'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    successDescription: 'the current time for the timezone requested in JSON format',
  })
  .output(DateTimeJsonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpIpv4 = os
  .route({
    method: 'GET',
    path: '/ip/{ipv4}',
    summary:
      'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    successDescription: 'the current time for the timezone requested in JSON format',
  })
  .input(v.object({ ipv4: v.string() }))
  .output(DateTimeJsonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpIpv4Txt = os
  .route({
    method: 'GET',
    path: '/ip/{ipv4}.txt',
    summary:
      'request the current time based on the ip of the request. note: this is a "best guess" obtained from open-source data.',
    successDescription: 'the current time for the timezone requested in plain text',
  })
  .input(v.object({ ipv4: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
