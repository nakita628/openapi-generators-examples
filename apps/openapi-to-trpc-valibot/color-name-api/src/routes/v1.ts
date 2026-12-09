import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          list: PossibleListsSchema,
          values: v.string(),
          noduplicates: v.boolean(),
          goodnamesonly: v.boolean(),
          description: v.boolean(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          colors: v.array(ColorSchema),
          paletteTitle: v.pipe(
            v.string(),
            v.description(
              'A creatively generated name for the color palette when multiple colors are requested',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Names: t.procedure
    .input(
      v.partial(
        v.object({ name: v.pipe(v.string(), v.minCodePoints(3)), list: PossibleListsSchema }),
      ),
    )
    .output(
      v.partial(
        v.object({
          colors: v.pipe(
            v.array(ColorBasicSchema),
            v.description('Array of colors matching the search term'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Lists: t.procedure
    .input(v.partial(v.object({ list: PossibleListsSchema })))
    .output(
      v.union([
        v.partial(
          v.object({
            availableColorNameLists: v.pipe(
              v.array(v.string()),
              v.description('Array of all available list keys'),
            ),
            listDescriptions: v.pipe(
              v.partial(
                v.object({ default: ListDescriptionSchema, bestOf: ListDescriptionSchema }),
              ),
              v.description('Object containing descriptions for each list'),
            ),
          }),
        ),
        ListDescriptionSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Swatch: t.procedure
    .input(
      v.object({
        color: v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)),
        name: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
