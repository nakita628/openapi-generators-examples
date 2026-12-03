import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      EmployeeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
      activeOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(
    v.object({
      StatutorySickLeaveID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
  )
  .output(EmployeeStatutorySickLeaveObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
