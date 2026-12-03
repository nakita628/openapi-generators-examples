import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const productOptionAddJsonRouter = t.router({
  postProductOptionAddJson: t.procedure
    .input(
      v.object({
        name: v.string(),
        type: v.picklist([
          'option_type_select',
          'option_type_text',
          'option_type_radio',
          'option_type_checkbox',
          'option_type_textarea',
          'option_type_readonly',
          'option_type_multiselect',
          'option_type_multicheckbox',
          'option_type_file',
          'option_type_date',
          'option_type_datetime',
          'option_type_time',
        ]),
        product_id: v.optional(v.string()),
        default_option_value: v.optional(v.string()),
        option_values: v.optional(v.string()),
        description: v.optional(v.string()),
        avail: v.optional(v.boolean(), true),
        sort_order: v.optional(v.pipe(v.number(), v.integer()), 0),
        required: v.optional(v.boolean(), false),
        clear_cache: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ option_id: v.string(), product_option_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
