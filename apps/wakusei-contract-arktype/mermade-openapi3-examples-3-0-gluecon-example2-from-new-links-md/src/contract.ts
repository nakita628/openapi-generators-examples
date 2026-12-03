import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getEmployeesId: oc
    .route({
      method: 'GET',
      path: '/employees/{id}',
      successDescription: 'A representation of an employee',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'id?': 'string', 'username?': 'string', 'managerId?': 'string' })),
}
