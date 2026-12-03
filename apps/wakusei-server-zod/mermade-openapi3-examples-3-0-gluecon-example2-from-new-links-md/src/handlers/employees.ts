import { os } from '@orpc/server'
import * as z from 'zod'

export const getEmployeesId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
