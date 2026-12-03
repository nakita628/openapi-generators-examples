import { initTRPC, TRPCError } from '@trpc/server'
import { SamsungPreviewSchema } from '../components'

const t = initTRPC.create()

export const samsungPreviewRouter = t.router({
  getSamsungPreview: t.procedure.output(SamsungPreviewSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
