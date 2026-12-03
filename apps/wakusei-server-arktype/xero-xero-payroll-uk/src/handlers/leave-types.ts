import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ActiveOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ LeaveTypeID: type('string.uuid') }))
  .output(LeaveTypeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
