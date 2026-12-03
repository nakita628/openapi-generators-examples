import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDelete = os
  .route({
    method: 'POST',
    path: '/delete',
    tags: ['Delete'],
    summary: 'Delete time series data from InfluxDB',
    successStatus: 204,
    successDescription: 'delete has been accepted',
  })
  .input(
    type({
      'org?': type('string').describe('Only points from this organization are deleted.'),
      'bucket?': type('string').describe('Only points from this bucket are deleted.'),
      'orgID?': type('string'),
      'bucketID?': type('string').describe('Only points from this bucket ID are deleted.'),
      'predicate?': type('string').describe('InfluxQL-like delete statement'),
      start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('RFC3339Nano'),
      stop: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('RFC3339Nano'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
