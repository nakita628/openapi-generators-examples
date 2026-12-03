import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PhonePlaybackResponseSchema } from '../components'

const t = initTRPC.create()

export const phonePlaybackRouter = t.router({
  postPhonePlayback: t.procedure
    .output(Schema.toStandardSchemaV1(PhonePlaybackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
