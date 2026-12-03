import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOpenapiJson = os
  .route({
    method: 'GET',
    path: '/openapi.json',
    summary: 'This document',
    description:
      'The OpenAPI description of this tree, written at the end of the build that produced it.',
    successDescription: 'OpenAPI 3.1 document',
  })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
