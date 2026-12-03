import { os } from '@orpc/server'
import * as v from 'valibot'
import { MetadataSchema } from '../components'

export const getMetadataDimensions = os
  .route({
    method: 'GET',
    path: '/metadata/dimensions',
    tags: ['metadata'],
    description: 'List the metadata for the dimensions available to this AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .output(MetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetadataMetrics = os
  .route({
    method: 'GET',
    path: '/metadata/metrics',
    tags: ['metadata'],
    description: 'List the metadata for the metrics available to this AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .output(MetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
