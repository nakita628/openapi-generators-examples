import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InputStringToFileSchema } from '../components'

const t = initTRPC.create()

export const StringToFileRouter = t.router({
  postStringToFile: t.procedure
    .input(InputStringToFileSchema)
    .output(v.file())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
