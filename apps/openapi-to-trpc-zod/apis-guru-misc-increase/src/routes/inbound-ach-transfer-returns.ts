import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAnAchReturnParametersSchema,
  InboundAchTransferReturnListSchema,
  InboundAchTransferReturnSchema,
} from '../components'

const t = initTRPC.create()

export const inboundAchTransferReturnsRouter = t.router({
  getInboundAchTransferReturns: t.procedure
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .int()
          .min(0)
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
      }),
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
      z.object({
        inbound_ach_transfer_return_id: z
          .string()
          .meta({ description: 'The identifier of the Inbound ACH Transfer Return to retrieve.' }),
      }),
    )
    .output(InboundAchTransferReturnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
