import { os } from '@orpc/server'

export const postConvert = os
  .route({
    method: 'POST',
    path: '/convert',
    description:
      'Convert the number into its Arabic text representation\nحول العدد إلى ما يقابله كتابة',
    successDescription: 'number converted to text successfully, تمت عملية التفقيط بنجاح',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
