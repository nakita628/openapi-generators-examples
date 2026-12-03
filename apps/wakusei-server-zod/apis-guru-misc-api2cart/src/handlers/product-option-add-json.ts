import { os } from '@orpc/server'
import * as z from 'zod'

export const postProductOptionAddJson = os
  .route({
    method: 'POST',
    path: '/product.option.add.json',
    tags: ['product'],
    description: 'Add product option from store.',
    successDescription: 'successful operation',
  })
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
      avail: z.stringbool().default(true).exactOptional(),
      sort_order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      required: z.stringbool().default(false).exactOptional(),
      clear_cache: z.stringbool().default(true).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
