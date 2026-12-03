import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountNumberListSchema,
  AccountNumberSchema,
  CreateAnAccountNumberParametersSchema,
} from '../components'

export const getAccountNumbers = os
  .route({
    method: 'GET',
    path: '/account_numbers',
    summary: 'List Account Numbers',
    successDescription: 'Account Number List',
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
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'disabled', 'canceled']),
          v.description('The status to retrieve Account Numbers for.'),
        ),
      ),
      account_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Filter Account Numbers to those belonging to the specified Account.'),
        ),
      ),
    }),
  )
  .output(AccountNumberListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountNumbers = os
  .route({
    method: 'POST',
    path: '/account_numbers',
    summary: 'Create an Account Number',
    successDescription: 'Account Number',
  })
  .input(CreateAnAccountNumberParametersSchema)
  .output(AccountNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountNumbersAccountNumberId = os
  .route({
    method: 'GET',
    path: '/account_numbers/{account_number_id}',
    summary: 'Retrieve an Account Number',
    successDescription: 'Account Number',
  })
  .input(
    v.object({
      account_number_id: v.pipe(
        v.string(),
        v.description('The identifier of the Account Number to retrieve.'),
      ),
    }),
  )
  .output(AccountNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountNumbersAccountNumberId = os
  .route({
    method: 'PATCH',
    path: '/account_numbers/{account_number_id}',
    summary: 'Update an Account Number',
    successDescription: 'Account Number',
  })
  .input(
    v.object({
      account_number_id: v.pipe(v.string(), v.description('The identifier of the Account Number.')),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('The name you choose for the Account Number.'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'disabled', 'canceled']),
          v.description('This indicates if transfers can be made to the Account Number.'),
        ),
      ),
    }),
  )
  .output(AccountNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
