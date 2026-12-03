import { os } from '@orpc/server'
import * as v from 'valibot'
import { OBReadStatement2Schema } from '../components'

export const getStatements = os
  .route({
    method: 'GET',
    path: '/statements',
    tags: ['Statements'],
    summary: 'Get Statements',
    description:
      'Enables an AISP to retrieve statement information for account(s) that the PSU has consented to.',
    successDescription: 'Statements Read',
  })
  .input(
    v.object({
      fromStatementDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2026-01-01T00:00:00'] }),
        ),
      ),
      toStatementDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ examples: ['2026-12-31T23:59:59'] }),
        ),
      ),
    }),
  )
  .output(OBReadStatement2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
