import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePlaybackKeyPairResponseSchema } from '../components'

const t = initTRPC.create()

export const DeletePlaybackKeyPairRouter = t.router({
  postDeletePlaybackKeyPair: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          arn: Schema.String.check(
            Schema.isPattern(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:playback-key\/[a-zA-Z0-9-]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'ARN of the key pair to be deleted.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletePlaybackKeyPairResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
