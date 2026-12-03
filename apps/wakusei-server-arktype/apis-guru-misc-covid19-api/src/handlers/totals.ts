import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTotals = os
  .route({
    method: 'GET',
    path: '/totals',
    tags: ['Totals'],
    summary: 'getLatestTotals',
    description: 'Get latest data for whole world.',
    successDescription: 'Latest data about COVID-19 for whole world',
  })
  .input(type({ 'format?': type("'json' | 'xml'") }))
  .output(
    type(
      type({
        'confirmed?': 'number.integer',
        'critical?': 'number.integer',
        'deaths?': 'number.integer',
        'lastChange?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'recovered?': 'number.integer',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
