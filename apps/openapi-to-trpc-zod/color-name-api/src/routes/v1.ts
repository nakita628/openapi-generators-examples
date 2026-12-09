import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ColorBasicSchema,
  ColorSchema,
  ListDescriptionSchema,
  PossibleListsSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Docs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1: t.procedure
    .input(
      z.object({
        list: PossibleListsSchema.exactOptional(),
        values: z.string().exactOptional(),
        noduplicates: z.boolean().exactOptional(),
        goodnamesonly: z.boolean().exactOptional(),
        description: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        colors: z.array(ColorSchema).exactOptional(),
        paletteTitle: z
          .string()
          .meta({
            description:
              'A creatively generated name for the color palette when multiple colors are requested',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Names: t.procedure
    .input(
      z.object({
        name: z.string().min(3).exactOptional(),
        list: PossibleListsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        colors: z
          .array(ColorBasicSchema)
          .meta({ description: 'Array of colors matching the search term' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Lists: t.procedure
    .input(z.object({ list: PossibleListsSchema.exactOptional() }))
    .output(
      z.xor([
        z.object({
          availableColorNameLists: z
            .array(z.string())
            .meta({ description: 'Array of all available list keys' })
            .exactOptional(),
          listDescriptions: z
            .object({
              default: ListDescriptionSchema.exactOptional(),
              bestOf: ListDescriptionSchema.exactOptional(),
            })
            .meta({ description: 'Object containing descriptions for each list' })
            .exactOptional(),
        }),
        ListDescriptionSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Swatch: t.procedure
    .input(
      z.object({
        color: z.string().regex(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/),
        name: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
