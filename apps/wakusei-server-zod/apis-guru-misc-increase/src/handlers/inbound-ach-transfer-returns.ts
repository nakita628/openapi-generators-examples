import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateAnAchReturnParametersSchema,
  InboundAchTransferReturnListSchema,
  InboundAchTransferReturnSchema,
} from '../components'

export const getInboundAchTransferReturns = os
  .route({
    method: 'GET',
    path: '/inbound_ach_transfer_returns',
    summary: 'List Inbound ACH Transfer Returns',
    successDescription: 'Inbound ACH Transfer Return List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
    }),
  )
  .output(InboundAchTransferReturnListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboundAchTransferReturns = os
  .route({
    method: 'POST',
    path: '/inbound_ach_transfer_returns',
    summary: 'Create an ACH Return',
    successDescription: 'Inbound ACH Transfer Return',
  })
  .input(CreateAnAchReturnParametersSchema)
  .output(InboundAchTransferReturnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInboundAchTransferReturnsInboundAchTransferReturnId = os
  .route({
    method: 'GET',
    path: '/inbound_ach_transfer_returns/{inbound_ach_transfer_return_id}',
    summary: 'Retrieve an Inbound ACH Transfer Return',
    successDescription: 'Inbound ACH Transfer Return',
  })
  .input(
    z.object({
      inbound_ach_transfer_return_id: z
        .string()
        .meta({ description: 'The identifier of the Inbound ACH Transfer Return to retrieve.' }),
    }),
  )
  .output(InboundAchTransferReturnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
