import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListStudiosOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListStudiosRouter = t.router({
  postXAmzTargetElasticMapReduceListStudios: t.procedure
    .input(v.partial(v.object({ Marker: v.string() })))
    .output(ListStudiosOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
