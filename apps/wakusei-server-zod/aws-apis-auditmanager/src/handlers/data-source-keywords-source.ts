import { os } from '@orpc/server'
import * as z from 'zod'
import { ListKeywordsForDataSourceResponseSchema } from '../components'

export const getDataSourceKeywordsSource = os
  .route({
    method: 'GET',
    path: '/dataSourceKeywords#source',
    description:
      ' Returns a list of keywords that are pre-mapped to the specified control data source. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      source: z.enum([
        'AWS_Cloudtrail',
        'AWS_Config',
        'AWS_Security_Hub',
        'AWS_API_Call',
        'MANUAL',
      ]),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/=]*$/)
        .min(1)
        .max(1000)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
    }),
  )
  .output(ListKeywordsForDataSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
