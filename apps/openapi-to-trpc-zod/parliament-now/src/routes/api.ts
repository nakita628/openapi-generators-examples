import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnnunciatorMessageTypeSchema, MessageViewModelSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiMessageMessageAnnunciatorCurrent: t.procedure
    .input(z.object({ annunciator: AnnunciatorMessageTypeSchema }))
    .output(MessageViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessageMessageAnnunciatorDate: t.procedure
    .input(
      z.object({
        annunciator: AnnunciatorMessageTypeSchema,
        date: z.iso.datetime({ offset: true }),
      }),
    )
    .output(MessageViewModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
