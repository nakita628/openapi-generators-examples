import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StyleEntitySchema } from '../components'

const t = initTRPC.create()

export const stylesRouter = t.router({
  getStylesPath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(StyleEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStylesPath: t.procedure.input(z.object({ path: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchStylesPath: t.procedure
    .input(z.object({ path: z.string() }))
    .output(StyleEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
