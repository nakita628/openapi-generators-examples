import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormFieldSetEntitySchema, PostFormFieldSetsSchema } from '../components'

const t = initTRPC.create()

export const formFieldSetsRouter = t.router({
  getFormFieldSets: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(FormFieldSetEntitySchema))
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
    .input(z.object({ id: z.int32() }))
    .output(FormFieldSetEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFormFieldSetsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFormFieldSetsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        form_fields: z
          .array(
            z.object({
              default_option: z
                .string()
                .meta({ description: 'Default option to be preselected in the dropdown or radio.' })
                .exactOptional(),
              field_type: z
                .string()
                .meta({ description: 'Type of field: text, text_area, dropdown, or radio' })
                .exactOptional(),
              help_text: z.string().meta({ description: 'Help text of field' }).exactOptional(),
              id: z.int32().meta({ description: 'Id of existing Form Field' }).exactOptional(),
              label: z.string().meta({ description: 'Label of Field' }).exactOptional(),
              options_for_select: z
                .string()
                .meta({ description: 'List of options for dropdown or radio' })
                .exactOptional(),
              required: z
                .boolean()
                .meta({ description: 'Is this a required field? (default true)' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        skip_company: z.boolean().meta({ description: 'Skip validating company' }).exactOptional(),
        skip_email: z.boolean().meta({ description: 'Skip validating form email' }).exactOptional(),
        skip_name: z.boolean().meta({ description: 'Skip validating form name' }).exactOptional(),
        title: z.string().meta({ description: 'Title to be displayed' }).exactOptional(),
      }),
    )
    .output(FormFieldSetEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
