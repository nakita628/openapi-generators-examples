import { os } from '@orpc/server'
import { type } from 'arktype'

export const getEmployeesId = os
  .route({
    method: 'GET',
    path: '/employees/{id}',
    successDescription: 'A representation of an employee',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'id?': 'string', 'username?': 'string', 'managerId?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
