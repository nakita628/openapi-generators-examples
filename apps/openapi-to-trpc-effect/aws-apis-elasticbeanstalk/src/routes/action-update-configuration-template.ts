import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConfigurationOptionSettingSchema, OptionSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateConfigurationTemplateRouter = t.router({
  getActionUpdateConfigurationTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          TemplateName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          OptionSettings: Schema.optionalKey(Schema.Array(ConfigurationOptionSettingSchema)),
          OptionsToRemove: Schema.optionalKey(Schema.Array(OptionSpecificationSchema)),
          Action: Schema.Literal('UpdateConfigurationTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateConfigurationTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateConfigurationTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
