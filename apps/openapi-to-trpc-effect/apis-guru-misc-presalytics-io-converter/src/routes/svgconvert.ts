import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const svgconvertRouter = t.router({
  postSvgconvert: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blob_name: Schema.optionalKey(Schema.String),
          blob_url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
