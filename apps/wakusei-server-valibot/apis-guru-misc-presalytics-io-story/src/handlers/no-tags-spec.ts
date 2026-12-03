import { os } from '@orpc/server'

export const getNoTagsSpec = os
  .route({
    method: 'GET',
    path: '/no_tags_spec',
    summary: 'Specification: No tags',
    description:
      'json-formatted version of this spec with the tags removed to help with codegen processes',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
