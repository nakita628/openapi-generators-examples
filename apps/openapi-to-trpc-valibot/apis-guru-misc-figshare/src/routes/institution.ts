import { initTRPC, TRPCError } from '@trpc/server'
import { ResponseMessageSchema } from '../components'

const t = initTRPC.create()

export const institutionRouter = t.router({
  postInstitutionHrfeedUpload: t.procedure.output(ResponseMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
