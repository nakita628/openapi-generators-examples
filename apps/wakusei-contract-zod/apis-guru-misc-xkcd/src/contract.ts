import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getInfo0Json: oc.route({
    method: 'GET',
    path: '/info.0.json',
    description: 'Fetch current comic and metadata.\n',
  }),
  getComicIdInfo0Json: oc
    .route({
      method: 'GET',
      path: '/{comicId}/info.0.json',
      description: 'Fetch comics and metadata  by comic id.\n',
    })
    .input(
      z.object({
        comicId: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
}
