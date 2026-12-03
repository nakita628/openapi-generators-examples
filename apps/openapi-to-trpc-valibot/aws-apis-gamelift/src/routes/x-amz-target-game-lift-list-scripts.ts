import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListScriptsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListScriptsRouter = t.router({
  postXAmzTargetGameLiftListScripts: t.procedure
    .input(v.partial(v.object({ Limit: v.string(), NextToken: v.string() })))
    .output(ListScriptsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
