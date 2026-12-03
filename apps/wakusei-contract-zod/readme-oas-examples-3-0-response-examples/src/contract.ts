import { oc } from '@orpc/contract'

export const contract = {
  getExample: oc.route({
    method: 'GET',
    path: '/example',
    description: 'Showcase of responses with an `example` property present.',
  }),
  getExamples: oc.route({
    method: 'GET',
    path: '/examples',
    description: 'Showcase of responses with an `examples` property present.',
    successStatus: 201,
  }),
}
