import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: LedgerBillingGroupReportSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLedgerBillingGroupReportsId = os
  .route({
    method: 'GET',
    path: '/ledger_billing_group_reports/{id}',
    tags: ['Reports'],
    summary: 'Retrieve a ledger billing group report',
    successDescription: 'Expected ledger billing group report response to a valid request',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: LedgerBillingGroupReportSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
