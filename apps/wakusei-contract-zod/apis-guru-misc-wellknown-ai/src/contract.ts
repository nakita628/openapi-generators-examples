import { oc } from '@orpc/contract'

export const contract = {
  getApiPlugins: oc.route({
    method: 'GET',
    path: '/api/plugins',
    description:
      'Returns a list of Wellknown ai-plugins json objects from the Wellknown ai-plugins registry.',
    successDescription: 'A list of Wellknown ai-plugins json objects.',
  }),
  getPlugins: oc.route({
    method: 'GET',
    path: '/plugins',
    tags: ['Plugins'],
    summary: 'List all the Wellknown AI Plugins.',
    description: 'List all the Wellknown AI Plugins. Returns ai-plugin.json objects in an array',
  }),
}
