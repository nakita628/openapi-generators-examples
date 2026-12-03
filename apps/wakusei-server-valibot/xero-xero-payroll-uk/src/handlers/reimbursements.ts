import { os } from '@orpc/server'
import * as v from 'valibot'
import { ReimbursementObjectSchema, ReimbursementSchema, ReimbursementsSchema } from '../components'

export const getReimbursements = os
  .route({
    method: 'GET',
    path: '/Reimbursements',
    tags: ['PayrollUk'],
    summary: 'Retrieves reimbursements',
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
    }),
  )
  .output(ReimbursementsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReimbursements = os
  .route({
    method: 'POST',
    path: '/Reimbursements',
    tags: ['PayrollUk'],
    summary: 'Creates a new reimbursement',
    successDescription: 'search results matching criteria',
  })
  .input(ReimbursementSchema)
  .output(ReimbursementObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReimbursementsReimbursementID = os
  .route({
    method: 'GET',
    path: '/Reimbursements/{ReimbursementID}',
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific reimbursement by using a unique reimbursement id',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      ReimbursementID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ReimbursementObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
