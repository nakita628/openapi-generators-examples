import { os } from '@orpc/server'
import { SettingsObjectSchema } from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/Settings',
    tags: ['PayrollAu'],
    summary: 'Retrieves payroll settings',
    successDescription: 'payroll settings',
  })
  .output(SettingsObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
