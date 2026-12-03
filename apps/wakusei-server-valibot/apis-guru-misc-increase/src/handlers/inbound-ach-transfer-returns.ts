import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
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
    v.object({
      inbound_ach_transfer_return_id: v.pipe(
        v.string(),
        v.description('The identifier of the Inbound ACH Transfer Return to retrieve.'),
      ),
    }),
  )
  .output(InboundAchTransferReturnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
