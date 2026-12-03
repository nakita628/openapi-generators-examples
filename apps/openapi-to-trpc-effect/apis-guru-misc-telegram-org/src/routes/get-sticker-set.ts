import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { StickerSetSchema } from '../components'

const t = initTRPC.create()

export const getStickerSetRouter = t.router({
  postGetStickerSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String.annotate({ description: 'Name of the sticker set' }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: StickerSetSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
