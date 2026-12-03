import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'where?': type('string'),
      'order?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type(EmployeeSchema).array())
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
  .input(type({ EmployeeID: type('string.uuid') }))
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
  .input(type({ EmployeeID: type('string.uuid') }))
  .output(EmployeesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
