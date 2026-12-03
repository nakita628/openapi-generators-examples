import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getEmployeesId: oc
    .route({
      method: 'GET',
      path: '/employees/{id}',
      successDescription: 'A representation of an employee',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ id: v.string(), username: v.string(), managerId: v.string() }))),
}
