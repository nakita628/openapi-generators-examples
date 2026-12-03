import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      org: v.optional(
        v.pipe(v.string(), v.description('Only points from this organization are deleted.')),
      ),
      bucket: v.optional(
        v.pipe(v.string(), v.description('Only points from this bucket are deleted.')),
      ),
      orgID: v.optional(v.string()),
      bucketID: v.optional(
        v.pipe(v.string(), v.description('Only points from this bucket ID are deleted.')),
      ),
      predicate: v.optional(
        v.pipe(
          v.string(),
          v.description('InfluxQL-like delete statement'),
          v.metadata({ examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'] }),
        ),
      ),
      start: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('RFC3339Nano'),
      ),
      stop: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('RFC3339Nano'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
