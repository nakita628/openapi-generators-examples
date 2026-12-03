import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OverlayCreateSchema, OverlayImagesRequestUpdateSchema, OverlaySchema } from '../components'

const t = initTRPC.create()

export const overlaysRouter = t.router({
  getOverlays: t.procedure
    .input(
      v.object({
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(OverlaySchema) }),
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
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(OverlaySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOverlaysId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(OverlaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOverlaysId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
        end_time: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'End time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch. Must be greater than start_time when set.',
            ),
            v.metadata({ examples: [1620086400] }),
          ),
        ),
        images_input: v.optional(
          v.pipe(
            OverlayImagesRequestUpdateSchema,
            v.description(
              'Overlay images input for create/update requests. Accepts either base64-encoded image data or image URLs with aspect ratios.',
            ),
            v.metadata({
              examples: [
                {
                  source_type: 'image_url',
                  items: [
                    {
                      ratio: 'ONE_TO_ONE',
                      url: 'https://example.com/overlays/summer-sale-1x1.png',
                    },
                    {
                      ratio: 'TWO_TO_THREE',
                      url: 'https://example.com/overlays/summer-sale-2x3.png',
                    },
                  ],
                },
              ],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('Name of the overlay. Max length 100 characters.'),
            v.metadata({ examples: ['Summer Sale 2026'] }),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'Start time of the overlay as a Unix timestamp. In requests, use seconds since epoch. Responses return milliseconds since epoch.',
            ),
            v.metadata({ examples: [1620000000] }),
          ),
        ),
        user_overlay_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(50)),
            v.description(
              'Merchant-provided overlay ID for external reference. Max length 50 characters when provided.',
            ),
            v.metadata({ examples: ['summer-sale-01'] }),
          ),
        ),
      }),
    )
    .output(OverlaySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
