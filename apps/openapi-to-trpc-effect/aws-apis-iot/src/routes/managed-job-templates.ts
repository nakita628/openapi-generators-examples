import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeManagedJobTemplateResponseSchema,
  ListManagedJobTemplatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const managedJobTemplatesRouter = t.router({
  getManagedJobTemplatesTemplateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          templateVersion: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[1-9]+.[0-9]+/)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeManagedJobTemplateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManagedJobTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListManagedJobTemplatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
