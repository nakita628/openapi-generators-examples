import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FormFieldSetEntitySchema, PostFormFieldSetsSchema } from '../components'

const t = initTRPC.create()

export const formFieldSetsRouter = t.router({
  getFormFieldSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FormFieldSetEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFormFieldSets: t.procedure
    .input(Schema.toStandardSchemaV1(PostFormFieldSetsSchema))
    .output(Schema.toStandardSchemaV1(FormFieldSetEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormFieldSetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(FormFieldSetEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFormFieldSetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFormFieldSetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          form_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                default_option: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Default option to be preselected in the dropdown or radio.',
                  }),
                ),
                field_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Type of field: text, text_area, dropdown, or radio',
                  }),
                ),
                help_text: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Help text of field' }),
                ),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description: 'Id of existing Form Field',
                  }),
                ),
                label: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Label of Field' }),
                ),
                options_for_select: Schema.optionalKey(
                  Schema.String.annotate({ description: 'List of options for dropdown or radio' }),
                ),
                required: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Is this a required field? (default true)',
                  }),
                ),
              }),
            ),
          ),
          skip_company: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Skip validating company' }),
          ),
          skip_email: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Skip validating form email' }),
          ),
          skip_name: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Skip validating form name' }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title to be displayed' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormFieldSetEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
