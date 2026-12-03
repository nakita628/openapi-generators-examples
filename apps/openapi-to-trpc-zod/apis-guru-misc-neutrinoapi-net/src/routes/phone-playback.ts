import { initTRPC, TRPCError } from '@trpc/server'
import { PhonePlaybackResponseSchema } from '../components'

const t = initTRPC.create()

export const phonePlaybackRouter = t.router({
  postPhonePlayback: t.procedure.output(PhonePlaybackResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
