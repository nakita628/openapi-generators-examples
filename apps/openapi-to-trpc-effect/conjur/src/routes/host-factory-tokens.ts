import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const hostFactoryTokensRouter = t.router({
  postHostFactoryTokens: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            expiration: Schema.String,
            cidr: Schema.Array(Schema.String),
            token: Schema.String,
          }),
        ).annotate({
          jsonSchemaExamples: [
            [
              {
                expiration: '2017-08-04T22:27:20+00:00',
                cidr: ['127.0.0.1/32', '127.0.0.2/32'],
                token: '281s2ag1g8s7gd2ezf6td3d619b52t9gaak3w8rj0p38124n384sq7x',
              },
              {
                expiration: '2017-08-04T22:27:20+00:00',
                cidr: ['127.0.0.1/32', '127.0.0.2/32'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            jsonSchemaExamples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
