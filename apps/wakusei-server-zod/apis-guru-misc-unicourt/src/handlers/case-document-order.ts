import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CaseDocumentOrderCallbackListResponseSchema,
  CaseDocumentOrderCallbackSchema,
  CaseDocumentOrderRequestSchema,
} from '../components'

export const putCaseDocumentOrder = os
  .route({
    method: 'PUT',
    path: '/caseDocumentOrder',
    tags: ['Case Documents API'],
    summary: 'Add Case Document Order for requested Document Ids.',
    description: 'Add Case Document Order for requested Document Ids.',
  })
  .input(CaseDocumentOrderRequestSchema)
  .output(CaseDocumentOrderCallbackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseDocumentOrderCallbacks = os
  .route({
    method: 'GET',
    path: '/caseDocumentOrder/callbacks',
    tags: ['Case Documents API'],
    summary: 'Get Case Document Order Callback list for a requested Date.',
    description: 'Get Case Document Order Callback list for a requested Date.',
  })
  .input(
    z.object({
      date: z.iso.datetime({ offset: true }).length(25).exactOptional(),
      status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(CaseDocumentOrderCallbackListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId = os
  .route({
    method: 'GET',
    path: '/caseDocumentOrder/callbacks/{caseDocumentOrderCallbackId}',
    tags: ['Case Documents API'],
    summary: 'Get Case Document Order Callback for a requested Case Document Order Callback Id.',
    description:
      'Get Case Document Order Callback for a requested Case Document Order Callback Id.',
  })
  .input(z.object({ caseDocumentOrderCallbackId: z.string().length(18) }))
  .output(CaseDocumentOrderCallbackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
