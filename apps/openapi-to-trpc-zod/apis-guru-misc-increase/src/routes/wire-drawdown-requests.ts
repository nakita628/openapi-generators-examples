import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAWireDrawdownRequestParametersSchema,
  WireDrawdownRequestListSchema,
  WireDrawdownRequestSchema,
} from '../components'

const t = initTRPC.create()

export const wireDrawdownRequestsRouter = t.router({
  getWireDrawdownRequests: t.procedure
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
    .output(WireDrawdownRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWireDrawdownRequests: t.procedure
    .input(CreateAWireDrawdownRequestParametersSchema)
    .output(WireDrawdownRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWireDrawdownRequestsWireDrawdownRequestId: t.procedure
    .input(
      z.object({
        wire_drawdown_request_id: z
          .string()
          .meta({ description: 'The identifier of the Wire Drawdown Request to retrieve.' }),
      }),
    )
    .output(WireDrawdownRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
