import { os } from '@orpc/server'
import * as v from 'valibot'
import { CaseExportCallbackListResponseSchema, CaseExportCallbackSchema } from '../components'

export const getCaseExportCallbacks = os
  .route({
    method: 'GET',
    path: '/caseExport/callbacks',
    tags: ['Case Export API'],
    summary: 'Get Case Export Callback list for a requested Date.',
    description: 'Retrieve callbacks according to the specified criteria.',
  })
  .input(
    v.object({
      date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.codePoints(25),
          ),
          v.metadata({ examples: ['2022-03-08T10:17:56+00:00'] }),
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
  .output(CaseExportCallbackListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseExportCallbacksCaseExportCallbackId = os
  .route({
    method: 'GET',
    path: '/caseExport/callbacks/{caseExportCallbackId}',
    tags: ['Case Export API'],
    summary: 'Get Case Export Callback for a requested Case Export Callback Id.',
    description: 'Retrieve the specified case export callback object.',
  })
  .input(v.object({ caseExportCallbackId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CaseExportCallbackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseExportCaseId = os
  .route({
    method: 'GET',
    path: '/caseExport/{caseId}',
    tags: ['Case Export API'],
    summary: 'Gets case exported for a requested Case ID.',
    description: 'Retrieve information about the specified case export.',
    successDescription: 'The request is recieved.',
  })
  .input(v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) }))
  .output(CaseExportCallbackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
