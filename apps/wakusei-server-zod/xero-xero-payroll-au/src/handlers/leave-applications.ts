import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.array(LeaveApplicationSchema))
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
  .input(
    z.object({
      LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    }),
  )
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
  .input(
    z.object({
      LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    }),
  )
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
  .input(
    z.object({
      LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    }),
  )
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
  .input(
    z.object({
      LeaveApplicationID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    }),
  )
  .output(LeaveApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
