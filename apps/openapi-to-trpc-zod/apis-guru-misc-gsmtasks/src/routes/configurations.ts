import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginatedConfigurationSerializerV2ListSchema } from '../components'

const t = initTRPC.create()

export const configurationsRouter = t.router({
  getConfigurations: t.procedure
    .input(
      z.object({
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(PaginatedConfigurationSerializerV2ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
