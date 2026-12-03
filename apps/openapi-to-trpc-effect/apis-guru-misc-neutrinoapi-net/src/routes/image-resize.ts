import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const imageResizeRouter = t.router({
  postImageResize: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
