import { os } from '@orpc/server'

export const getUserSystemOverrides = os
  .route({
    method: 'GET',
    path: '/UserSystemOverrides/',
    tags: [''],
    description:
      'Get the user-specific system overrides that should be respected alongside common systems.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
