import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StyleEntitySchema } from '../components'

const t = initTRPC.create()

export const stylesRouter = t.router({
  getStylesPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(StyleEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStylesPath: t.procedure.input(v.object({ path: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchStylesPath: t.procedure
    .input(v.object({ path: v.string() }))
    .output(StyleEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
