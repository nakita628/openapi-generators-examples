import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CheckDepositListSchema,
  CheckDepositSchema,
  CreateACheckDepositParametersSchema,
} from '../components'

export const getCheckDeposits = os
  .route({
    method: 'GET',
    path: '/check_deposits',
    summary: 'List Check Deposits',
    successDescription: 'Check Deposit List',
  })
  .input(
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
      account_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter Check Deposits to those belonging to the specified Account.'),
        ),
      ),
      'created_at.after': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
      'created_at.before': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
      'created_at.on_or_after': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
      'created_at.on_or_before': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
          ),
        ),
      ),
    }),
  )
  .output(CheckDepositListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCheckDeposits = os
  .route({
    method: 'POST',
    path: '/check_deposits',
    summary: 'Create a Check Deposit',
    successDescription: 'Check Deposit',
  })
  .input(CreateACheckDepositParametersSchema)
  .output(CheckDepositSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCheckDepositsCheckDepositId = os
  .route({
    method: 'GET',
    path: '/check_deposits/{check_deposit_id}',
    summary: 'Retrieve a Check Deposit',
    successDescription: 'Check Deposit',
  })
  .input(
    v.object({
      check_deposit_id: v.pipe(
        v.string(),
        v.description('The identifier of the Check Deposit to retrieve.'),
      ),
    }),
  )
  .output(CheckDepositSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
