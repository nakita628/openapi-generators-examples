import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getApod: oc
    .route({
      method: 'GET',
      path: '/apod',
      tags: ['request tag'],
      summary: 'Returns images',
      description: 'Returns the picture of the day',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        date: v.optional(v.string()),
        hd: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(v.any())),
}
