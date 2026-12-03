import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      date: z.iso
        .datetime({ offset: true })
        .length(25)
        .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
        .exactOptional(),
      status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .meta({ examples: [1] })
        .exactOptional(),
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
  .input(z.object({ caseExportCallbackId: z.string().length(18) }))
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
  .input(z.object({ caseId: z.string().length(18) }))
  .output(CaseExportCallbackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
