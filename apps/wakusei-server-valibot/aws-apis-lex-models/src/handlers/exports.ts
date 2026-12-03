import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetExportResponseSchema } from '../components'

export const getExportsNameVersionResourceTypeExportType = os
  .route({
    method: 'GET',
    path: '/exports/#name&version&resourceType&exportType',
    description: 'Exports the contents of a Amazon Lex resource in a specified format. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.regex(/[a-zA-Z_]+/), v.minCodePoints(1), v.maxCodePoints(100)),
      version: v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      resourceType: v.picklist(['BOT', 'INTENT', 'SLOT_TYPE']),
      exportType: v.picklist(['ALEXA_SKILLS_KIT', 'LEX']),
    }),
  )
  .output(GetExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
