import { initTRPC, TRPCError } from '@trpc/server'
import { JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const defaultStreamsRouter = t.router({
  postDefaultStreams: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteDefaultStreams: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
