import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const qrRouter = t.router({
  getQr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          format: Schema.optionalKey(Schema.String),
          margin: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: "The output format of the QR code, e.g., 'png' or 'svg'.",
            }),
          ),
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The height of the QR code in pixels.',
            }),
          ),
          margin: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The margin around the QR code in pixels.',
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text to be encoded in the QR code.' }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The width of the QR code in pixels.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
