import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubUserJSONWebTokenSchema } from '../components'

const t = initTRPC.create()

export const makeSubUserKeyRouter = t.router({
  postMakeSubUserKey: t.procedure
    .input(
      z.object({
        apiID: z.string(),
        apiKey: z.string(),
        siteName: z.string().default('localhost').exactOptional(),
        endPoints: z.array(z.string()).default(['*']).exactOptional(),
      }),
    )
    .output(SubUserJSONWebTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
