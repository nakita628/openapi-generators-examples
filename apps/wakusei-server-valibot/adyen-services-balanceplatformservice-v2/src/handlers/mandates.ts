import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      balanceAccountId: v.optional(v.string()),
      paymentInstrumentId: v.optional(v.string()),
      cursor: v.optional(v.string()),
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
  .input(v.object({ mandateId: v.string() }))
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
    v.object({
      mandateId: v.string(),
      paymentInstrumentId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The unique identifier of the payment instrument linked to the mandate.'),
        ),
      ),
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
  .input(v.object({ mandateId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
