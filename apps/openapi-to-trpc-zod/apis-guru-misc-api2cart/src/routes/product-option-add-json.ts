import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productOptionAddJsonRouter = t.router({
  postProductOptionAddJson: t.procedure
    .input(
      z.object({
        name: z.string(),
        type: z.enum([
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
        product_id: z.string().exactOptional(),
        default_option_value: z.string().exactOptional(),
        option_values: z.string().exactOptional(),
        description: z.string().exactOptional(),
        avail: z.boolean().default(true).exactOptional(),
        sort_order: z.int().default(0).exactOptional(),
        required: z.boolean().default(false).exactOptional(),
        clear_cache: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            option_id: z.string().exactOptional(),
            product_option_id: z.string().exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
