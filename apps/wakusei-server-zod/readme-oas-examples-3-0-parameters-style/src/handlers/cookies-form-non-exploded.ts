import { os } from '@orpc/server'

export const getCookiesFormNonExploded = os
  .route({
    method: 'GET',
    path: '/cookies#formNonExploded',
    tags: ['Cookie'],
    summary: 'Form (non-exploded)',
    description:
      'Support and handling of cookie parameters with `style: form` and `explode: false` serialization.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Parameter Serialization](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#style-values)\n\n> Please note that due to browser security restrictions surrounding cookies, cookies only will be sent if the API server URL is the same as where this guide is being served from.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
