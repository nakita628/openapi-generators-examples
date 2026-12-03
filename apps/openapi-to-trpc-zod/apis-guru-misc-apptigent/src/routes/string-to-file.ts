import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InputStringToFileSchema } from '../components'

const t = initTRPC.create()

export const StringToFileRouter = t.router({
  postStringToFile: t.procedure
    .input(InputStringToFileSchema)
    .output(z.file())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
