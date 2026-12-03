import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ColorSchema, PossibleListsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      v.partial(
        v.object({ list: PossibleListsSchema, values: v.string(), noduplicates: v.boolean() }),
      ),
    )
    .output(v.partial(v.object({ colors: v.array(ColorSchema), paletteTitle: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
