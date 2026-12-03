import { os } from '@orpc/server'
import * as v from 'valibot'
import { DirectoryListSchema, RestDescriptionSchema } from '../components'

export const getApis = os
  .route({
    method: 'GET',
    path: '/apis',
    tags: ['apis'],
    description: 'Retrieve the list of APIs supported at this endpoint.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      alt: v.optional(v.literal('json')),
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
      name: v.optional(v.string()),
      preferred: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(DirectoryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApisApiVersionRest = os
  .route({
    method: 'GET',
    path: '/apis/{api}/{version}/rest',
    tags: ['apis'],
    description: 'Retrieve the description of a particular version of an api.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      api: v.string(),
      version: v.string(),
      alt: v.optional(v.literal('json')),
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
  .output(RestDescriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
