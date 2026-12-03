import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCategoryImageAddJson = os
  .route({
    method: 'POST',
    path: '/category.image.add.json',
    tags: ['category'],
    description: 'Add image to category',
    successDescription: 'successful operation',
  })
  .input(
    type({
      category_id: type('string'),
      image_name: type('string'),
      url: type('string'),
      'label?': type('string'),
      'mime?': type('string'),
      type: type("'base' | 'thumbnail'"),
      'position?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'image_path?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
