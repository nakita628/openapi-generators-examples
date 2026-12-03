import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RiftboundContentV1RiftboundContentDTOSchema } from '../components'

const t = initTRPC.create()

export const riftboundRouter = t.router({
  getRiftboundContentV1Contents: t.procedure
    .input(z.object({ locale: z.string().exactOptional() }))
    .output(RiftboundContentV1RiftboundContentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
