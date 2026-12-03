import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetExportResponseSchema } from '../components'

export const getExportsNameVersionResourceTypeExportType = os
  .route({
    method: 'GET',
    path: '/exports/#name&version&resourceType&exportType',
    description: 'Exports the contents of a Amazon Lex resource in a specified format. ',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .and(/[a-zA-Z_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      version: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      resourceType: type("'BOT' | 'INTENT' | 'SLOT_TYPE'"),
      exportType: type("'ALEXA_SKILLS_KIT' | 'LEX'"),
    }),
  )
  .output(GetExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
