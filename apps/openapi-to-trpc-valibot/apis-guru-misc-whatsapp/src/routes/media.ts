import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UploadMediaResponseSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  postMedia: t.procedure.output(UploadMediaResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaMediaId: t.procedure.input(v.object({ MediaId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMediaMediaId: t.procedure.input(v.object({ MediaId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
