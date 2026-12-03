import { oc } from '@orpc/contract'

export const contract = {
  get: oc.route({
    method: 'GET',
    path: '/',
    summary: 'List API versions',
    successDescription: '200 response',
  }),
  getV2: oc.route({
    method: 'GET',
    path: '/v2',
    summary: 'Show API version details',
    successDescription: '200 response',
  }),
}
