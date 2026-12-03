import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UploadMediaResponseSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  postMedia: t.procedure.output(UploadMediaResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaMediaId: t.procedure.input(z.object({ MediaId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMediaMediaId: t.procedure.input(z.object({ MediaId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
