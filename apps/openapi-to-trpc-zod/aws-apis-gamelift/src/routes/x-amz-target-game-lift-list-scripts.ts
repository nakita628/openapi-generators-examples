import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListScriptsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListScriptsRouter = t.router({
  postXAmzTargetGameLiftListScripts: t.procedure
    .input(z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }))
    .output(ListScriptsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
