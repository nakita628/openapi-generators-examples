import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EcSchema } from '../components'

const t = initTRPC.create()

export const ecRouter = t.router({
  getEc: t.procedure
    .input(
      z.object({
        password: z.string(),
        outputFormat: z.string().exactOptional(),
        penalty: z.number().exactOptional(),
        reqId: z.string().exactOptional(),
      }),
    )
    .output(EcSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
