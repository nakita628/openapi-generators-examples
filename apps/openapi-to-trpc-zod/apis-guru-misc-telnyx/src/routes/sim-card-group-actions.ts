import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, SIMCardGroupActionSchema } from '../components'

const t = initTRPC.create()

export const simCardGroupActionsRouter = t.router({
  getSimCardGroupActions: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        'filter[sim_card_group_id]': z
          .uuid()
          .meta({ examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] })
          .exactOptional(),
        'filter[status]': z
          .enum(['in-progress', 'completed', 'failed'])
          .meta({ examples: ['in-progress'] })
          .exactOptional(),
        'filter[type]': z
          .enum(['set_private_wireless_gateway', 'remove_private_wireless_gateway'])
          .meta({ examples: ['set_private_wireless_gateway'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(SIMCardGroupActionSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardGroupActionsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
    .output(z.object({ data: SIMCardGroupActionSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
