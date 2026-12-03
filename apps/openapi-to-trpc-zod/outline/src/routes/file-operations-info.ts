import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const fileOperationsInfoRouter = t.router({
  postFileOperationsInfo: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }) }),
    )
    .output(z.object({ data: FileOperationSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
