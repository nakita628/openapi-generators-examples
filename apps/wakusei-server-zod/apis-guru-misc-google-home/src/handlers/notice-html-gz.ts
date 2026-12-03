import { os } from '@orpc/server'

export const getNOTICEHtmlGz = os
  .route({
    method: 'GET',
    path: '/NOTICE.html.gz',
    tags: ['Static Files'],
    summary: 'Legal Notice',
    description: 'All licenses of programs used by Home.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
