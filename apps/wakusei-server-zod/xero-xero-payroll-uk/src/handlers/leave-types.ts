import { os } from '@orpc/server'
import * as z from 'zod'
import { LeaveTypeObjectSchema, LeaveTypeSchema, LeaveTypesSchema } from '../components'

export const getLeaveTypes = os
  .route({
    method: 'GET',
    path: '/LeaveTypes',
    tags: ['PayrollUk'],
    summary: 'Retrieves leave types',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ActiveOnly: z.stringbool().exactOptional(),
    }),
  )
  .output(LeaveTypesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLeaveTypes = os
  .route({
    method: 'POST',
    path: '/LeaveTypes',
    tags: ['PayrollUk'],
    summary: 'Creates a new leave type',
    successDescription: 'search results matching criteria',
  })
  .input(LeaveTypeSchema)
  .output(LeaveTypeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaveTypesLeaveTypeID = os
  .route({
    method: 'GET',
    path: '/LeaveTypes/{LeaveTypeID}',
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific leave type by using a unique leave type ID',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ LeaveTypeID: z.uuid() }))
  .output(LeaveTypeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
