import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FolderSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsFoldersRouter = t.router({
  getSharedItemsFolders: t.procedure
    .input(v.partial(v.object({ fields: v.array(v.string()) })))
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
