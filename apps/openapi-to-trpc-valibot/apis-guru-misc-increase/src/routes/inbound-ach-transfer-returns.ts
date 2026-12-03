import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateAnAchReturnParametersSchema,
  InboundAchTransferReturnListSchema,
  InboundAchTransferReturnSchema,
} from '../components'

const t = initTRPC.create()

export const inboundAchTransferReturnsRouter = t.router({
  getInboundAchTransferReturns: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
    )
    .output(InboundAchTransferReturnListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundAchTransferReturns: t.procedure
    .input(CreateAnAchReturnParametersSchema)
    .output(InboundAchTransferReturnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundAchTransferReturnsInboundAchTransferReturnId: t.procedure
    .input(
      v.object({
        inbound_ach_transfer_return_id: v.pipe(
          v.string(),
          v.description('The identifier of the Inbound ACH Transfer Return to retrieve.'),
        ),
      }),
    )
    .output(InboundAchTransferReturnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
