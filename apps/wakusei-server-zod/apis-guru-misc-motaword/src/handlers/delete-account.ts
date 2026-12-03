import { os } from '@orpc/server'
import { OperationStatusSchema } from '../components'

export const deleteDeleteAccount = os
  .route({
    method: 'DELETE',
    path: '/delete-account',
    tags: ['User'],
    summary: 'Delete your account',
    description:
      'Delete your MotaWord account. Be careful; once deleted, you will not have access to MotaWord via API or your dashboards.',
    successDescription: 'Successful operation',
  })
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
