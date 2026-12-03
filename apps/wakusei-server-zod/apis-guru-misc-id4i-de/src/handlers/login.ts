import { os } from '@orpc/server'
import { AccountCredentialsSchema } from '../components'

export const postLogin = os
  .route({ method: 'POST', path: '/login', tags: ['Accounts'], description: 'ID4i API Login' })
  .input(AccountCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
