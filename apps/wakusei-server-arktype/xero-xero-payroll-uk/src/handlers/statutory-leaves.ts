import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EmployeeStatutoryLeavesSummariesSchema,
  EmployeeStatutorySickLeaveObjectSchema,
  EmployeeStatutorySickLeaveSchema,
} from '../components'

export const getStatutoryLeavesSummaryEmployeeID = os
  .route({
    method: 'GET',
    path: '/StatutoryLeaves/Summary/{EmployeeID}',
    tags: ['PayrollUk'],
    summary:
      "Retrieves a specific employee's summary of statutory leaves using a unique employee ID",
    successDescription: 'search results matching criteria',
  })
  .input(
    type({
      EmployeeID: type('string.uuid'),
      'activeOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(EmployeeStatutoryLeavesSummariesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatutoryLeavesSick = os
  .route({
    method: 'POST',
    path: '/StatutoryLeaves/Sick',
    tags: ['PayrollUk'],
    summary: 'Creates statutory sick leave records',
    successDescription: 'search results matching criteria',
  })
  .input(EmployeeStatutorySickLeaveSchema)
  .output(EmployeeStatutorySickLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatutoryLeavesSickStatutorySickLeaveID = os
  .route({
    method: 'GET',
    path: '/StatutoryLeaves/Sick/{StatutorySickLeaveID}',
    tags: ['PayrollUk'],
    summary: 'Retrieves a statutory sick leave for an employee',
    successDescription: 'search results matching criteria',
  })
  .input(type({ StatutorySickLeaveID: type('string.uuid') }))
  .output(EmployeeStatutorySickLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
