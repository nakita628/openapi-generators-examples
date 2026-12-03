import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const fileOperationsRedirectRouter = t.router({
  postFileOperationsRedirect: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
