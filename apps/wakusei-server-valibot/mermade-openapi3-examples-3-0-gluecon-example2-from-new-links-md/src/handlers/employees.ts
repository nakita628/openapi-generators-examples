import { os } from '@orpc/server'
import * as v from 'valibot'

export const getEmployeesId = os
  .route({
    method: 'GET',
    path: '/employees/{id}',
    successDescription: 'A representation of an employee',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ id: v.string(), username: v.string(), managerId: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
