import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListDomainNames = os
  .route({
    method: 'GET',
    path: '/#Action=ListDomainNames',
    description: 'Lists all search domains owned by an account.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ListDomainNames'), Version: v.literal('2013-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListDomainNames = os
  .route({
    method: 'POST',
    path: '/#Action=ListDomainNames',
    description: 'Lists all search domains owned by an account.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ListDomainNames'), Version: v.literal('2013-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
