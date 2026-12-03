import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNameAuthorities = os
  .route({
    method: 'GET',
    path: '/nameAuthorities',
    tags: ['name authority'],
    summary: 'Get all name authorities',
    description:
      'Gets a list of all name authorities responsible for naming decisions of the geographical names in the BC Geographical Names Information System (BCGNIS)',
    successDescription: 'A list of name authorities',
  })
  .input(v.object({ outputFormat: v.optional(v.picklist(['json', 'xml']), 'json') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
