import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTapesOutputSchema, TapeARNsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListTapesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListTapes: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        TapeARNs: TapeARNsSchema.exactOptional(),
      }),
    )
    .output(ListTapesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
