import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
      'status?': type("'IN_PROGRESS' | 'COMPLETE' | 'FAILURE'"),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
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
  .input(
    type({
      caseExportCallbackId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  )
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
  .input(
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  )
  .output(CaseExportCallbackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
