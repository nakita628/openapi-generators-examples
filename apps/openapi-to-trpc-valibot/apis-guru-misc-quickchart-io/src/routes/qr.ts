import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const qrRouter = t.router({
  getQr: t.procedure
    .input(
      v.partial(
        v.object({
          text: v.string(),
          width: v.pipe(v.number(), v.integer()),
          height: v.pipe(v.number(), v.integer()),
          format: v.string(),
          margin: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQr: t.procedure
    .input(
      v.partial(
        v.object({
          format: v.pipe(
            v.string(),
            v.description("The output format of the QR code, e.g., 'png' or 'svg'."),
          ),
          height: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The height of the QR code in pixels.'),
          ),
          margin: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The margin around the QR code in pixels.'),
          ),
          text: v.pipe(v.string(), v.description('The text to be encoded in the QR code.')),
          width: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The width of the QR code in pixels.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
