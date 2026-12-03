import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssetResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const viewRouter = t.router({
  getViewFolder: t.procedure
    .input(z.object({ path: z.string() }))
    .output(z.array(AssetResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getViewFolderUniquePaths: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
