import { os } from '@orpc/server'
import * as z from 'zod'
import { EmployeeSchema, EmployeesSchema } from '../components'

export const getEmployees = os
  .route({
    method: 'GET',
    path: '/Employees',
    tags: ['PayrollAu'],
    summary: 'Searches payroll employees',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(EmployeesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployees = os
  .route({
    method: 'POST',
    path: '/Employees',
    tags: ['PayrollAu'],
    summary: 'Creates a payroll employee',
    successDescription: 'A successful request',
  })
  .input(z.array(EmployeeSchema))
  .output(EmployeesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmployeesEmployeeID = os
  .route({
    method: 'GET',
    path: '/Employees/{EmployeeID}',
    tags: ['PayrollAu'],
    summary: "Retrieves an employee's detail by unique employee id",
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(EmployeesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEmployeesEmployeeID = os
  .route({
    method: 'POST',
    path: '/Employees/{EmployeeID}',
    tags: ['PayrollAu'],
    summary: "Updates an employee's detail",
    description: 'Update properties on a single employee',
    successDescription: 'A successful request',
  })
  .input(
    z.object({ EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(EmployeesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
