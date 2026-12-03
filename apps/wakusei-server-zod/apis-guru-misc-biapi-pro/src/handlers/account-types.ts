import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountTypeSchema } from '../components'

export const getAccountTypes = os
  .route({
    method: 'GET',
    path: '/account_types',
    tags: ['Banks'],
    summary: 'Get account types',
    successDescription: 'accounttypes',
  })
  .input(z.object({ expand: z.string().exactOptional() }))
  .output(
    z.object({
      accounttypes: z.array(AccountTypeSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountTypesIdAccountType = os
  .route({
    method: 'GET',
    path: '/account_types/{id_account_type}',
    tags: ['Banks'],
    summary: 'Get an account type',
    successDescription: 'Successful GET on AccountType resource',
  })
  .input(
    z.object({
      id_account_type: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(AccountTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
