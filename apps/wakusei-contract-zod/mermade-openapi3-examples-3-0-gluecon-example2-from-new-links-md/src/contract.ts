import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getEmployeesId: oc
    .route({
      method: 'GET',
      path: '/employees/{id}',
      successDescription: 'A representation of an employee',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        managerId: z.string().exactOptional(),
      }),
    ),
}
