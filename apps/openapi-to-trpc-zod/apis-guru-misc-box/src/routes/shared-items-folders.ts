import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FolderSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsFoldersRouter = t.router({
  getSharedItemsFolders: t.procedure
    .input(z.object({ fields: z.array(z.string()).exactOptional() }))
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
