import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DisbursementRepaymentInfoUpdateSchema,
  DisbursementSchema,
  DisbursementsSchema,
  GrantInfoSchema,
  GrantSchema,
  GrantsSchema,
} from '../components'

export const getGrants = os
  .route({
    method: 'GET',
    path: '/grants',
    tags: ['Grants'],
    summary: 'Get all the grants of an account holder',
    description: 'Returns a list of all the grants of a specific account holder.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(z.object({ counterpartyAccountHolderId: z.string() }))
  .output(GrantsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGrants = os
  .route({
    method: 'POST',
    path: '/grants',
    tags: ['Grants'],
    summary: 'Make a request for a grant',
    description: 'Make a request for a grant on behalf of an account holder.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(GrantInfoSchema)
  .output(GrantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGrantsGrantId = os
  .route({
    method: 'GET',
    path: '/grants/{grantId}',
    tags: ['Grants'],
    summary: 'Get the details of a grant',
    description: 'Returns the details of the specified grant.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(z.object({ grantId: z.string() }))
  .output(GrantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGrantsGrantIdDisbursements = os
  .route({
    method: 'GET',
    path: '/grants/{grantId}/disbursements',
    tags: ['Grants'],
    summary: 'Get all the disbursements of a grant',
    description: 'Returns the disbursements of a specified grant.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(z.object({ grantId: z.string() }))
  .output(DisbursementsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGrantsGrantIdDisbursementsDisbursementId = os
  .route({
    method: 'GET',
    path: '/grants/{grantId}/disbursements/{disbursementId}',
    tags: ['Grants'],
    summary: 'Get disbursement details',
    description: 'Returns the details of a disbursement specified in the path.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(z.object({ grantId: z.string(), disbursementId: z.string() }))
  .output(DisbursementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGrantsGrantIdDisbursementsDisbursementId = os
  .route({
    method: 'PATCH',
    path: '/grants/{grantId}/disbursements/{disbursementId}',
    tags: ['Grants'],
    summary: 'Update the repayment configuration of a disbursement',
    description:
      "Update the percentage of your user's net income that is deducted for repaying the grant.",
    successDescription: 'OK - The request has succeeded.',
  })
  .input(
    z.object({
      grantId: z.string().min(1),
      disbursementId: z.string().min(1),
      repayment: DisbursementRepaymentInfoUpdateSchema.exactOptional(),
    }),
  )
  .output(DisbursementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
