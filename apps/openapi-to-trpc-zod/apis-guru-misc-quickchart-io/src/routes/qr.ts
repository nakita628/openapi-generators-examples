import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const qrRouter = t.router({
  getQr: t.procedure
    .input(
      z.object({
        text: z.string().exactOptional(),
        width: z.int().exactOptional(),
        height: z.int().exactOptional(),
        format: z.string().exactOptional(),
        margin: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQr: t.procedure
    .input(
      z.object({
        format: z
          .string()
          .meta({ description: "The output format of the QR code, e.g., 'png' or 'svg'." })
          .exactOptional(),
        height: z
          .int()
          .meta({ description: 'The height of the QR code in pixels.' })
          .exactOptional(),
        margin: z
          .int()
          .meta({ description: 'The margin around the QR code in pixels.' })
          .exactOptional(),
        text: z
          .string()
          .meta({ description: 'The text to be encoded in the QR code.' })
          .exactOptional(),
        width: z.int().meta({ description: 'The width of the QR code in pixels.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
