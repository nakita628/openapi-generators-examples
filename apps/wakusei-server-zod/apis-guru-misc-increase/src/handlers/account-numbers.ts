import { os } from '@orpc/server'
import * as z from 'zod'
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
      status: z
        .enum(['active', 'disabled', 'canceled'])
        .meta({ description: 'The status to retrieve Account Numbers for.' })
        .exactOptional(),
      account_id: z
        .string()
        .meta({
          description: 'Filter Account Numbers to those belonging to the specified Account.',
        })
        .exactOptional(),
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
    z.object({
      account_number_id: z
        .string()
        .meta({ description: 'The identifier of the Account Number to retrieve.' }),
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
    z.object({
      account_number_id: z.string().meta({ description: 'The identifier of the Account Number.' }),
      name: z
        .string()
        .min(1)
        .max(200)
        .meta({ description: 'The name you choose for the Account Number.' })
        .exactOptional(),
      status: z
        .enum(['active', 'disabled', 'canceled'])
        .meta({ description: 'This indicates if transfers can be made to the Account Number.' })
        .exactOptional(),
    }),
  )
  .output(AccountNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
