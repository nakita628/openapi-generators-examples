import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const hostFactoryTokensRouter = t.router({
  postHostFactoryTokens: t.procedure
    .output(
      v.pipe(
        v.array(v.object({ cidr: v.array(v.string()), expiration: v.string(), token: v.string() })),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHostFactoryTokensToken: t.procedure
    .input(
      v.object({
        token: v.pipe(
          v.string(),
          v.metadata({ examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
