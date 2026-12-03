import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FolderFullSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsFoldersRouter = t.router({
  getSharedItemsFolders: t.procedure
    .input(z.object({ fields: z.array(z.string()).exactOptional() }))
    .output(FolderFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
