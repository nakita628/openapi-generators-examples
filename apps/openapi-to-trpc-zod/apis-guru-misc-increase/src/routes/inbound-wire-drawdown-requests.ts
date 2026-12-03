import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InboundWireDrawdownRequestListSchema,
  InboundWireDrawdownRequestSchema,
} from '../components'

const t = initTRPC.create()

export const inboundWireDrawdownRequestsRouter = t.router({
  getInboundWireDrawdownRequests: t.procedure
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
    .output(InboundWireDrawdownRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboundWireDrawdownRequestsInboundWireDrawdownRequestId: t.procedure
    .input(
      z.object({
        inbound_wire_drawdown_request_id: z
          .string()
          .meta({
            description: 'The identifier of the Inbound Wire Drawdown Request to retrieve.',
          }),
      }),
    )
    .output(InboundWireDrawdownRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
