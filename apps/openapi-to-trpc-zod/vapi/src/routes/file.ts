import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const fileRouter = t.router({
  getFile: t.procedure
    .input(
      z.object({
        purpose: z.enum(['assistant', 'composer-attachment', 'knowledge-base-v2']).exactOptional(),
      }),
    )
    .output(z.array(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFile: t.procedure.output(FileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFileId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(40)
          .meta({
            description: 'This is the name of the file. This is just for your own reference.',
          })
          .exactOptional(),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
