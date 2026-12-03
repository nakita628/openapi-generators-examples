import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormFieldSetEntitySchema, PostFormFieldSetsSchema } from '../components'

const t = initTRPC.create()

export const formFieldSetsRouter = t.router({
  getFormFieldSets: t.procedure
    .input(
      v.partial(
        v.object({
          user_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(FormFieldSetEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFormFieldSets: t.procedure
    .input(PostFormFieldSetsSchema)
    .output(FormFieldSetEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormFieldSetsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(FormFieldSetEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFormFieldSetsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFormFieldSetsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        form_fields: v.optional(
          v.array(
            v.partial(
              v.object({
                default_option: v.pipe(
                  v.string(),
                  v.description('Default option to be preselected in the dropdown or radio.'),
                ),
                field_type: v.pipe(
                  v.string(),
                  v.description('Type of field: text, text_area, dropdown, or radio'),
                ),
                help_text: v.pipe(v.string(), v.description('Help text of field')),
                id: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Id of existing Form Field'),
                ),
                label: v.pipe(v.string(), v.description('Label of Field')),
                options_for_select: v.pipe(
                  v.string(),
                  v.description('List of options for dropdown or radio'),
                ),
                required: v.pipe(
                  v.boolean(),
                  v.description('Is this a required field? (default true)'),
                ),
              }),
            ),
          ),
        ),
        skip_company: v.optional(v.pipe(v.boolean(), v.description('Skip validating company'))),
        skip_email: v.optional(v.pipe(v.boolean(), v.description('Skip validating form email'))),
        skip_name: v.optional(v.pipe(v.boolean(), v.description('Skip validating form name'))),
        title: v.optional(v.pipe(v.string(), v.description('Title to be displayed'))),
      }),
    )
    .output(FormFieldSetEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
