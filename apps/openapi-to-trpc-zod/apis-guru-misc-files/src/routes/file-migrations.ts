import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileMigrationEntitySchema } from '../components'

const t = initTRPC.create()

export const fileMigrationsRouter = t.router({
  getFileMigrationsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(FileMigrationEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
