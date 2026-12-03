import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getHackathonsComingJson: oc
    .route({
      method: 'GET',
      path: '/hackathons/coming.json',
      tags: ['hackathons'],
      summary: 'Return a list of coming hackathons',
      successDescription: 'No response was specified',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
  getHackathonsIdJson: oc
    .route({
      method: 'GET',
      path: '/hackathons/{id}.json',
      tags: ['hackathons'],
      summary: 'Return the detail of a given hackathon',
      successDescription: 'No response was specified',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
  getSwaggerDocJson: oc.route({
    method: 'GET',
    path: '/swagger_doc.json',
    tags: ['swagger_doc'],
    summary: 'Swagger compatible API description',
    successDescription: 'No response was specified',
  }),
  getSwaggerDocNameJson: oc
    .route({
      method: 'GET',
      path: '/swagger_doc/{name}.json',
      tags: ['swagger_doc'],
      summary: 'Swagger compatible API description for specific API',
      successDescription: 'No response was specified',
    })
    .input(z.object({ name: z.string() })),
}
