import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FolderFullSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsFoldersRouter = t.router({
  getSharedItemsFolders: t.procedure
    .input(v.partial(v.object({ fields: v.array(v.string()) })))
    .output(FolderFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
