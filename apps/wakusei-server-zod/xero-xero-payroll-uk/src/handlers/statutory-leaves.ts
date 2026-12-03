import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      activeOnly: z.stringbool().exactOptional(),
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
  .input(
    z.object({
      StatutorySickLeaveID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    }),
  )
  .output(EmployeeStatutorySickLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
