import { os } from '@orpc/server'
import * as v from 'valibot'
import { CaseUpdateListResponseSchema } from '../components'

export const getCaseUpdates = os
  .route({
    method: 'GET',
    path: '/caseUpdates',
    tags: ['Case Update API'],
    summary: 'Get Case Update  list for a requested Date.',
    description: 'Retrieve case updates for the specified date.',
  })
  .input(
    v.object({
      caseId: v.optional(v.pipe(v.string(), v.codePoints(18))),
      requestedDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.codePoints(25),
        ),
      ),
      status: v.optional(v.picklist(['IN_PROGRESS', 'COMPLETE', 'FAILURE'])),
      pageNumber: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
      ),
    }),
  )
  .output(CaseUpdateListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
