import { os } from '@orpc/server'
import * as z from 'zod'
import { LedgerBillingGroupReportSchema, NewLedgerBillingGroupReportSchema } from '../components'

export const postLedgerBillingGroupReports = os
  .route({
    method: 'POST',
    path: '/ledger_billing_group_reports',
    tags: ['Reports'],
    summary: 'Create a ledger billing group report',
    successDescription: 'Expected ledger billing group report response to a valid request',
  })
  .input(NewLedgerBillingGroupReportSchema)
  .output(z.object({ data: LedgerBillingGroupReportSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLedgerBillingGroupReportsId = os
  .route({
    method: 'GET',
    path: '/ledger_billing_group_reports/{id}',
    tags: ['Reports'],
    summary: 'Retrieve a ledger billing group report',
    successDescription: 'Expected ledger billing group report response to a valid request',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: LedgerBillingGroupReportSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
