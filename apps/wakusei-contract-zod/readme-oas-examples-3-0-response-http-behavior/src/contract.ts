import { oc } from '@orpc/contract'

export const contract = {
  getCache: oc.route({
    method: 'GET',
    path: '/cache',
    summary: 'Load a file with caching headers',
    description:
      'Making this request without these parameters should make an uncached request. When you provide `if-modified-since` or `if-none-match` you should return a `304 Not Modified`.',
  }),
  getStatus302: oc.route({
    method: 'GET',
    path: '/status/302',
    summary: 'Redirect',
    description: 'Returns a `302 Found` status',
  }),
  getStatus204: oc.route({
    method: 'GET',
    path: '/status/204',
    summary: 'No content',
    description: 'Returns a `204 No Content` with no body',
  }),
}
