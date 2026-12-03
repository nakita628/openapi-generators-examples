import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BrowserJsonResponseSchema, InfoResponseSchema, SearchDataSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiDeletePic: t.procedure
    .input(z.object({ id_search: z.string().exactOptional(), id_pic: z.string().exactOptional() }))
    .output(BrowserJsonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInfo: t.procedure.output(InfoResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSearch: t.procedure
    .input(SearchDataSchema)
    .output(BrowserJsonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadPic: t.procedure.output(BrowserJsonResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
