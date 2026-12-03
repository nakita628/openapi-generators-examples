import { os } from '@orpc/server'

export const postGlobal = os
  .route({
    method: 'POST',
    path: '/global',
    tags: ['Global'],
    summary: 'Global servers + variables',
    description:
      'Support and handling of servers and server variables.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Server Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#serverObject)\n\n* [3.1.0 Server Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#serverObject)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
