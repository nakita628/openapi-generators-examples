import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      caseId: z.string().length(18).exactOptional(),
      requestedDate: z.iso.datetime({ offset: true }).length(25).exactOptional(),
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
  .output(CaseUpdateListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
