import { oc } from '@orpc/contract'

export const contract = {
  postConvert: oc.route({
    method: 'POST',
    path: '/convert',
    description:
      'Convert the number into its Arabic text representation\nحول العدد إلى ما يقابله كتابة',
    successDescription: 'number converted to text successfully, تمت عملية التفقيط بنجاح',
  }),
}
