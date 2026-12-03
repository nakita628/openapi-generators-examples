import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountStatementListSchema, AccountStatementSchema } from '../components'

export const getAccountStatements = os
  .route({
    method: 'GET',
    path: '/account_statements',
    summary: 'List Account Statements',
    successDescription: 'Account Statement List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      account_id: z
        .string()
        .meta({
          description: 'Filter Account Statements to those belonging to the specified Account.',
        })
        .exactOptional(),
      'statement_period_start.after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'statement_period_start.before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'statement_period_start.on_or_after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'statement_period_start.on_or_before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
    }),
  )
  .output(AccountStatementListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountStatementsAccountStatementId = os
  .route({
    method: 'GET',
    path: '/account_statements/{account_statement_id}',
    summary: 'Retrieve an Account Statement',
    successDescription: 'Account Statement',
  })
  .input(
    z.object({
      account_statement_id: z
        .string()
        .meta({ description: 'The identifier of the Account Statement to retrieve.' }),
    }),
  )
  .output(AccountStatementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
