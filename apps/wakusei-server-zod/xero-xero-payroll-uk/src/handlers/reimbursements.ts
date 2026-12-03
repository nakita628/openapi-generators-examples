import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ ReimbursementID: z.uuid() }))
  .output(ReimbursementObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
