import { os } from '@orpc/server'
import * as z from 'zod'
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
        .meta({ description: 'Filter Check Deposits to those belonging to the specified Account.' })
        .exactOptional(),
      'created_at.after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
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
    z.object({
      check_deposit_id: z
        .string()
        .meta({ description: 'The identifier of the Check Deposit to retrieve.' }),
    }),
  )
  .output(CheckDepositSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
