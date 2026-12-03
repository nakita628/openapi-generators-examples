import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['rating'],
    summary: 'List all company ESG Ratings',
    successDescription: 'An array of ESG Ratings',
  })
  .input(v.object({ q: v.string() }))
  .output(
    v.partial(
      v.object({
        company_name: v.string(),
        environment_score: v.number(),
        governance_score: v.number(),
        last_processing_date: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        social_score: v.number(),
        total: v.number(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
