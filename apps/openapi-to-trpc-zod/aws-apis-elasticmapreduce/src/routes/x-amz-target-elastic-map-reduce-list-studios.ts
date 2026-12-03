import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListStudiosOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListStudiosRouter = t.router({
  postXAmzTargetElasticMapReduceListStudios: t.procedure
    .input(z.object({ Marker: z.string().exactOptional() }))
    .output(ListStudiosOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
