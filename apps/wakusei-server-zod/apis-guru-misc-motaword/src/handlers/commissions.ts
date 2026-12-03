import { os } from '@orpc/server'
import { CommissionListSchema, ReportFilterSchema } from '../components'

export const getCommissions = os
  .route({
    method: 'GET',
    path: '/commissions',
    tags: ['Commission'],
    summary: 'Returns a commission list of current client.',
    successDescription: 'Commissions for client.',
  })
  .output(CommissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommissions = os
  .route({
    method: 'POST',
    path: '/commissions',
    tags: ['Commission'],
    summary: 'Returns a commission list of current client.',
    successDescription: 'Commissions for client.',
  })
  .input(ReportFilterSchema)
  .output(CommissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
