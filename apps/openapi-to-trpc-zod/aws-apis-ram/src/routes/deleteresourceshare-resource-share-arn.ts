import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteResourceShareResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteresourceshareResourceShareArnRouter = t.router({
  deleteDeleteresourceshareResourceShareArn: t.procedure
    .input(z.object({ resourceShareArn: z.string(), clientToken: z.string().exactOptional() }))
    .output(DeleteResourceShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
