import { os } from '@orpc/server'
import * as v from 'valibot'
import { WhatsAppUsageAggregationsResponseContainerSchema } from '../components'

export const getWhatsappUsageAggregations = os
  .route({
    method: 'GET',
    path: '/whatsapp_usage_aggregations',
    tags: ['WhatsApp Usage Aggregations'],
    description:
      'Generate and fetch WhatsApp usage aggregations synchronously. This endpoint will both generate and fetch the WhatsApp aggregations over a specified time period. ',
    successDescription: 'Successful',
  })
  .input(
    v.object({
      start_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
      ),
      end_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2020-07-01T00:00:00-06:00'] }),
        ),
      ),
    }),
  )
  .output(WhatsAppUsageAggregationsResponseContainerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
