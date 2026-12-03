import { os } from '@orpc/server'
import * as v from 'valibot'
import { ColumnsSchema } from '../components'

export const getMetadataReportTypeColumns = os
  .route({
    method: 'GET',
    path: '/metadata/{reportType}/columns',
    tags: ['metadata'],
    description: 'Lists all columns for a report type',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      reportType: v.string(),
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
  .output(ColumnsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
