import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.array(LeaveApplicationSchema))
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
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      LeaveApplicationID: v.pipe(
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
    v.object({
      LeaveApplicationID: v.pipe(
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
    v.object({
      LeaveApplicationID: v.pipe(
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
    v.object({
      LeaveApplicationID: v.pipe(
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
  .output(LeaveApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
