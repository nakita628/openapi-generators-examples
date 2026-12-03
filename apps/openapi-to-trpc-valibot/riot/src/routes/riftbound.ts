import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RiftboundContentV1RiftboundContentDTOSchema } from '../components'

const t = initTRPC.create()

export const riftboundRouter = t.router({
  getRiftboundContentV1Contents: t.procedure
    .input(v.partial(v.object({ locale: v.string() })))
    .output(RiftboundContentV1RiftboundContentDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
