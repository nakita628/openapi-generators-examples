import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DynamicContentCreateRequestSchema,
  DynamicContentListSchema,
  DynamicContentSchema,
  DynamicContentVariationRequestSchema,
} from '../components'

const t = initTRPC.create()

export const dynamicContentsRouter = t.router({
  getDynamicContents: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(
            v.pipe(v.number(), v.integer(), v.maxValue(50)),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    )
    .output(DynamicContentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicContents: t.procedure
    .input(DynamicContentCreateRequestSchema)
    .output(DynamicContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDynamicContentsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }))
    .output(DynamicContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDynamicContentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
            ),
            v.metadata({ examples: ['Support phone number'] }),
          ),
        ),
        default_locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        variations: v.optional(
          v.pipe(
            v.pipe(v.array(DynamicContentVariationRequestSchema), v.minLength(1)),
            v.description(
              "The full set of variations. Existing variations that aren't included are deleted.",
            ),
          ),
        ),
      }),
    )
    .output(DynamicContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDynamicContentsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['123'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
