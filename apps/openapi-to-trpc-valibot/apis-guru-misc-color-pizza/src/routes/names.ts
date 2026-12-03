import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ColorSchema, PossibleListsSchema } from '../components'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNames: t.procedure
    .input(v.object({ name: v.string(), list: v.optional(PossibleListsSchema) }))
    .output(v.partial(v.object({ colors: v.array(ColorSchema), paletteTitle: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
