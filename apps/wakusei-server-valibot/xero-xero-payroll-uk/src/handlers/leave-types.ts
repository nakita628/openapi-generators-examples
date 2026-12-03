import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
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
      ActiveOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(
    v.object({
      LeaveTypeID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(LeaveTypeObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
