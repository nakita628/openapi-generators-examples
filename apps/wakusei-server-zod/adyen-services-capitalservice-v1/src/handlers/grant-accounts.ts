import { os } from '@orpc/server'
import * as z from 'zod'
import { GrantAccountSchema } from '../components'

export const getGrantAccountsId = os
  .route({
    method: 'GET',
    path: '/grantAccounts/{id}',
    tags: ['Grant accounts'],
    summary: 'Get the information of your grant account',
    description:
      'Returns the details of the specified grant account. This account tracks existing grants in your marketplace or platform.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(GrantAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
