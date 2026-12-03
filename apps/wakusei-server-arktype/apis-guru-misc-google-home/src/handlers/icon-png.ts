import { os } from '@orpc/server'

export const getIconPng = os
  .route({
    method: 'GET',
    path: '/icon.png',
    tags: ['Static Files'],
    summary: 'Chromecast Icon',
    description:
      "**Update:** This no longer exists. It's not useful, anyway.\n\nA redirect to `http://www.gstatic.com/eureka/images/eureka_device.png`",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
