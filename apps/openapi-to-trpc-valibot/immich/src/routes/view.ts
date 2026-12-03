import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssetResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const viewRouter = t.router({
  getViewFolder: t.procedure
    .input(v.object({ path: v.string() }))
    .output(v.array(AssetResponseDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getViewFolderUniquePaths: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
