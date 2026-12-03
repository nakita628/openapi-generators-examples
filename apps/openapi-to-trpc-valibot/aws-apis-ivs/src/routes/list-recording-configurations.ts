import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListRecordingConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListRecordingConfigurationsRouter = t.router({
  postListRecordingConfigurations: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListRecordingConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
