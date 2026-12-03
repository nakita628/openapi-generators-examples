import { os } from '@orpc/server'

export const putCombo = os
  .route({
    method: 'PUT',
    path: '/combo',
    tags: ['Path'],
    summary: 'Path-common level and operation-level operation servers',
    description:
      'Support and handling of servers and server variables set at the path **and** operation level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Path Item Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#pathItemObject)\n\n* [3.1.0 Path Item Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#pathItemObject)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
