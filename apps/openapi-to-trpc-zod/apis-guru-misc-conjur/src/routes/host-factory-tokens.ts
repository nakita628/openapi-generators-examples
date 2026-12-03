import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const hostFactoryTokensRouter = t.router({
  postHostFactoryTokens: t.procedure
    .output(
      z
        .array(z.object({ cidr: z.array(z.string()), expiration: z.string(), token: z.string() }))
        .meta({
          examples: [
            [
              {
                cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                expiration: '2017-08-04T22:27:20+00:00',
                token: '281s2ag1g8s7gd2ezf6td3d619b52t9gaak3w8rj0p38124n384sq7x',
              },
              {
                cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                expiration: '2017-08-04T22:27:20+00:00',
                token: '2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4',
              },
            ],
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHostFactoryTokensToken: t.procedure
    .input(
      z.object({
        token: z
          .string()
          .meta({ examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
