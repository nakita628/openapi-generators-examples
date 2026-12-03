import { os } from '@orpc/server'
import { type } from 'arktype'
import { LeaveApplicationSchema, LeaveApplicationsSchema } from '../components'

export const getLeaveApplications = os
  .route({
    method: 'GET',
    path: '/LeaveApplications',
    tags: ['PayrollAu'],
    summary: 'Retrieves leave applications',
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
  .output(LeaveApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLeaveApplications = os
  .route({
    method: 'POST',
    path: '/LeaveApplications',
    tags: ['PayrollAu'],
    summary: 'Creates a leave application',
    successDescription: 'A successful request',
  })
  .input(type(LeaveApplicationSchema).array())
  .output(LeaveApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaveApplicationsV2 = os
  .route({
    method: 'GET',
    path: '/LeaveApplications/v2',
    tags: ['PayrollAu'],
    summary: 'Retrieves leave applications including leave requests',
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
  .output(LeaveApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaveApplicationsLeaveApplicationID = os
  .route({
    method: 'GET',
    path: '/LeaveApplications/{LeaveApplicationID}',
    tags: ['PayrollAu'],
    summary: 'Retrieves a leave application by a unique leave application id',
    successDescription: 'search results matching criteria',
  })
  .input(type({ LeaveApplicationID: type('string.uuid') }))
  .output(LeaveApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLeaveApplicationsLeaveApplicationID = os
  .route({
    method: 'POST',
    path: '/LeaveApplications/{LeaveApplicationID}',
    tags: ['PayrollAu'],
    summary: 'Updates a specific leave application',
    successDescription: 'A successful request',
  })
  .input(type({ LeaveApplicationID: type('string.uuid') }))
  .output(LeaveApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLeaveApplicationsLeaveApplicationIDApprove = os
  .route({
    method: 'POST',
    path: '/LeaveApplications/{LeaveApplicationID}/approve',
    tags: ['PayrollAu'],
    summary: 'Approve a requested leave application by a unique leave application id',
    successDescription: 'Application successfully approved',
  })
  .input(type({ LeaveApplicationID: type('string.uuid') }))
  .output(LeaveApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLeaveApplicationsLeaveApplicationIDReject = os
  .route({
    method: 'POST',
    path: '/LeaveApplications/{LeaveApplicationID}/reject',
    tags: ['PayrollAu'],
    summary: 'Reject a leave application by a unique leave application id',
    successDescription: 'Application successfully rejected',
  })
  .input(type({ LeaveApplicationID: type('string.uuid') }))
  .output(LeaveApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
