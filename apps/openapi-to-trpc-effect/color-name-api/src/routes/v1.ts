import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.optionalKey(PossibleListsSchema),
          values: Schema.optionalKey(Schema.String),
          noduplicates: Schema.optionalKey(Schema.Boolean),
          goodnamesonly: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          colors: Schema.optionalKey(Schema.Array(ColorSchema)),
          paletteTitle: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A creatively generated name for the color palette when multiple colors are requested',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Names: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ),
          ),
          list: Schema.optionalKey(PossibleListsSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          colors: Schema.optionalKey(
            Schema.Array(ColorBasicSchema).annotate({
              description: 'Array of colors matching the search term',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Lists: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ list: Schema.optionalKey(PossibleListsSchema) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            availableColorNameLists: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array of all available list keys',
              }),
            ),
            listDescriptions: Schema.optionalKey(
              Schema.Struct({
                default: Schema.optionalKey(ListDescriptionSchema),
                bestOf: Schema.optionalKey(ListDescriptionSchema),
              }).annotate({ description: 'Object containing descriptions for each list' }),
            ),
          }),
          ListDescriptionSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Swatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          color: Schema.String.check(Schema.isPattern(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
