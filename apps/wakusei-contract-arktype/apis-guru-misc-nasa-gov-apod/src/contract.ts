import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        'date?': type('string'),
        'hd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type('unknown[]')),
}
