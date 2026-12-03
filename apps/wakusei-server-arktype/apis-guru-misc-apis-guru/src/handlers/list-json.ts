import { os } from '@orpc/server'
import { APIsSchema } from '../components'

export const getListJson = os
  .route({
    method: 'GET',
    path: '/list.json',
    tags: ['APIs'],
    summary: 'List all APIs',
    description:
      'List all APIs in the directory.\nReturns links to the OpenAPI definitions for each API in the directory.\nIf API exist in multiple versions `preferred` one is explicitly marked.\nSome basic info from the OpenAPI definition is cached inside each object.\nThis allows you to generate some simple views without needing to fetch the OpenAPI definition for each API.\n',
  })
  .output(APIsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
