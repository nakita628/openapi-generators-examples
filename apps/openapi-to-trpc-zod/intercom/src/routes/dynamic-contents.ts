import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .max(50)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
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
    .input(z.object({ id: z.string().meta({ examples: ['123'] }) }))
    .output(DynamicContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDynamicContentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['123'] }),
        name: z
          .string()
          .max(255)
          .meta({
            description:
              "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
            examples: ['Support phone number'],
          })
          .exactOptional(),
        default_locale: z
          .string()
          .meta({
            description:
              "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
            examples: ['en'],
          })
          .exactOptional(),
        variations: z
          .array(DynamicContentVariationRequestSchema)
          .min(1)
          .meta({
            description:
              "The full set of variations. Existing variations that aren't included are deleted.",
          })
          .exactOptional(),
      }),
    )
    .output(DynamicContentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDynamicContentsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['123'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
