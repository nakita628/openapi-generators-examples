import { os } from '@orpc/server'
import * as z from 'zod'
import { ListMandatesResponseSchema, MandateSchema } from '../components'

export const getMandates = os
  .route({
    method: 'GET',
    path: '/mandates',
    tags: ['Direct debit mandates'],
    summary: 'Get a list of mandates',
    description:
      'Returns a list of all [direct debit mandates](https://docs.adyen.com/business-accounts/accept-direct-debits-uk) created for a business account.',
    successDescription: 'OK - The request has succeeded',
  })
  .input(
    z.object({
      balanceAccountId: z.string().exactOptional(),
      paymentInstrumentId: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  )
  .output(ListMandatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMandatesMandateId = os
  .route({
    method: 'GET',
    path: '/mandates/{mandateId}',
    tags: ['Direct debit mandates'],
    summary: 'Get a specific mandate',
    description:
      'Returns the details of the specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
    successDescription: 'OK - The request has succeeded',
  })
  .input(z.object({ mandateId: z.string() }))
  .output(MandateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMandatesMandateId = os
  .route({
    method: 'PATCH',
    path: '/mandates/{mandateId}',
    tags: ['Direct debit mandates'],
    summary: 'Amend a mandate',
    description:
      'Amend the specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
    successStatus: 202,
    successDescription: 'Accepted - The request has been accepted',
  })
  .input(
    z.object({
      mandateId: z.string(),
      paymentInstrumentId: z
        .string()
        .nullable()
        .meta({
          description: 'The unique identifier of the payment instrument linked to the mandate.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMandatesMandateIdCancel = os
  .route({
    method: 'POST',
    path: '/mandates/{mandateId}/cancel',
    tags: ['Direct debit mandates'],
    summary: 'Cancel a mandate',
    description:
      'Cancel a specified [direct debit mandate](https://docs.adyen.com/business-accounts/accept-direct-debits-uk).',
    successStatus: 202,
    successDescription: 'Accepted - The request has been accepted',
  })
  .input(z.object({ mandateId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
