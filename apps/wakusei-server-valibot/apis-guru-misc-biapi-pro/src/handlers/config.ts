import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConfigLogSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['Administration'],
    summary: 'Get configuration of the API.',
    description: '<br><br>',
    successDescription: 'standard HTTP response',
  })
  .input(v.object({ search: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfig = os
  .route({
    method: 'POST',
    path: '/config',
    tags: ['Administration'],
    summary: 'Insert/update configuration key(s)/value(s) on the API.',
    successDescription: 'standard HTTP response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigLogs = os
  .route({
    method: 'GET',
    path: '/config/logs',
    tags: ['Administration'],
    summary: 'Get configuration change history of the API.',
    description: '<br><br>',
    successDescription: 'configlogs',
  })
  .input(
    v.object({
      search: v.optional(v.string()),
      type: v.optional(v.string()),
      min_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      configlogs: v.array(ConfigLogSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
