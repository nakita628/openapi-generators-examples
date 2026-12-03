import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getTimestags: oc
    .route({ method: 'GET', path: '/timestags', successDescription: 'An array of tags' })
    .input(
      z.object({
        query: z.string(),
        filter: z.enum(['Des', 'Geo', 'Org', 'Per']).exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(z.array(z.array(z.string()))),
}
