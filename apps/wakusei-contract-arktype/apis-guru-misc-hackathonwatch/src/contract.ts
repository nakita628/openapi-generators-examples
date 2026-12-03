import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    .input(type({ name: type('string') })),
}
