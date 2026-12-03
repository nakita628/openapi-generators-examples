import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRecordingConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListRecordingConfigurationsRouter = t.router({
  postListRecordingConfigurations: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListRecordingConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
