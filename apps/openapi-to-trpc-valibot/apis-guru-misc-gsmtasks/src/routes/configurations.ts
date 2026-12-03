import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginatedConfigurationSerializerV2ListSchema } from '../components'

const t = initTRPC.create()

export const configurationsRouter = t.router({
  getConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.number(), v.integer()),
          format: v.picklist(['json', 'xlsx']),
          page_size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(PaginatedConfigurationSerializerV2ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
