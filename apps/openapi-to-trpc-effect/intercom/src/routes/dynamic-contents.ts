import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)).annotate({
              jsonSchemaExamples: [20],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicContentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicContents: t.procedure
    .input(Schema.toStandardSchemaV1(DynamicContentCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(DynamicContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDynamicContentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDynamicContentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "The name of the dynamic content. Must be unique in the workspace. Renaming doesn't change the `key`.",
              jsonSchemaExamples: ['Support phone number'],
            }),
          ),
          default_locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The locale whose variation is used when there's no variation for the requested locale. The dynamic content must have a variation for this locale that applies to all brands.",
              jsonSchemaExamples: ['en'],
            }),
          ),
          variations: Schema.optionalKey(
            Schema.Array(DynamicContentVariationRequestSchema)
              .check(Schema.isMinLength(1))
              .annotate({
                description:
                  "The full set of variations. Existing variations that aren't included are deleted.",
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DynamicContentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDynamicContentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['123'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
