import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OverlayCreateSchema, OverlayImagesRequestUpdateSchema, OverlaySchema } from '../components'

const t = initTRPC.create()

export const overlaysRouter = t.router({
  getOverlays: t.procedure
    .input(
      z.object({
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(OverlaySchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOverlays: t.procedure
    .input(OverlayCreateSchema)
    .output(OverlaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOverlaysId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(OverlaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOverlaysId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(OverlaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOverlaysId: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        end_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'End time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch. Must be greater than start_time when set.',
            examples: [1620086400],
          })
          .exactOptional(),
        images_input: OverlayImagesRequestUpdateSchema.meta({
          description:
            'Overlay images input for create/update requests. Accepts either base64-encoded image data or image URLs with aspect ratios.',
          examples: [
            {
              source_type: 'image_url',
              items: [
                { ratio: 'ONE_TO_ONE', url: 'https://example.com/overlays/summer-sale-1x1.png' },
                { ratio: 'TWO_TO_THREE', url: 'https://example.com/overlays/summer-sale-2x3.png' },
              ],
            },
          ],
        }).exactOptional(),
        name: z
          .string()
          .max(100)
          .meta({
            description: 'Name of the overlay. Max length 100 characters.',
            examples: ['Summer Sale 2026'],
          })
          .exactOptional(),
        start_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Start time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch.',
            examples: [1620000000],
          })
          .exactOptional(),
        user_overlay_id: z
          .string()
          .max(50)
          .meta({
            description:
              'Merchant-provided overlay ID for external reference. Max length 50 characters when provided.',
            examples: ['summer-sale-01'],
          })
          .exactOptional(),
      }),
    )
    .output(OverlaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
