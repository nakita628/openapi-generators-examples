import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SshKeyDetailSchema } from '../components'

const t = initTRPC.create()

export const sshRouter = t.router({
  getSsh: t.procedure
    .input(
      z.object({
        skip: z
          .int32()
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .int32()
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SshKeyDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
