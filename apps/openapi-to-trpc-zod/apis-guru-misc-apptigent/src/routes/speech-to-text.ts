import { initTRPC, TRPCError } from '@trpc/server'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const SpeechToTextRouter = t.router({
  postSpeechToText: t.procedure.output(OutputStringSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
