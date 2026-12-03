import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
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
    .input(v.object({ name: v.string() })),
}
