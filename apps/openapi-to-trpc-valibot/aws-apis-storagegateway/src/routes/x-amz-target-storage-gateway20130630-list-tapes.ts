import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTapesOutputSchema, TapeARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListTapesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListTapes: t.procedure
    .input(v.partial(v.object({ Limit: v.string(), Marker: v.string(), TapeARNs: TapeARNsSchema })))
    .output(ListTapesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
