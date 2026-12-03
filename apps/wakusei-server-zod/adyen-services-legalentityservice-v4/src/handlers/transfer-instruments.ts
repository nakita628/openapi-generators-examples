import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BankAccountInfoSchema,
  TransferInstrumentInfoSchema,
  TransferInstrumentSchema,
} from '../components'

export const postTransferInstruments = os
  .route({
    method: 'POST',
    path: '/transferInstruments',
    tags: ['Transfer instruments'],
    summary: 'Create a transfer instrument',
    description:
      'Creates a transfer instrument. \n\nA transfer instrument is a bank account that a legal entity owns. Adyen performs verification checks on the transfer instrument as required by payment industry regulations. We inform you of the verification results through webhooks or API responses.\n\nWhen the transfer instrument passes the verification checks, you can start sending funds from the balance platform to the transfer instrument (such as payouts).\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(TransferInstrumentInfoSchema)
  .output(TransferInstrumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransferInstrumentsId = os
  .route({
    method: 'GET',
    path: '/transferInstruments/{id}',
    tags: ['Transfer instruments'],
    summary: 'Get a transfer instrument',
    description:
      'Returns the details of a transfer instrument.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(z.object({ id: z.string() }))
  .output(TransferInstrumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransferInstrumentsId = os
  .route({
    method: 'DELETE',
    path: '/transferInstruments/{id}',
    tags: ['Transfer instruments'],
    summary: 'Delete a transfer instrument',
    description:
      'Deletes a transfer instrument.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successStatus: 204,
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransferInstrumentsId = os
  .route({
    method: 'PATCH',
    path: '/transferInstruments/{id}',
    tags: ['Transfer instruments'],
    summary: 'Update a transfer instrument',
    description:
      'Updates a transfer instrument.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    z.object({
      id: z.string(),
      bankAccount: BankAccountInfoSchema,
      legalEntityId: z
        .string()
        .meta({
          description:
            'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
        }),
      type: z
        .enum(['bankAccount', 'recurringDetail'])
        .meta({
          description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
        }),
    }),
  )
  .output(TransferInstrumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
