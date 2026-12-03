import { os } from '@orpc/server'
import { type } from 'arktype'
import { ReimbursementObjectSchema, ReimbursementSchema, ReimbursementsSchema } from '../components'

export const getReimbursements = os
  .route({
    method: 'GET',
    path: '/Reimbursements',
    tags: ['PayrollNz'],
    summary: 'Retrieves reimbursements',
    successDescription: 'search results matching criteria',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ReimbursementsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReimbursements = os
  .route({
    method: 'POST',
    path: '/Reimbursements',
    tags: ['PayrollNz'],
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
    tags: ['PayrollNz'],
    summary: 'Retrieves a specific reimbursement by using a unique reimbursement ID',
    successDescription: 'search results matching criteria',
  })
  .input(type({ ReimbursementID: type('string.uuid') }))
  .output(ReimbursementObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
