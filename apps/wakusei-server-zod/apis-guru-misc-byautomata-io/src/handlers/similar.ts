import { os } from '@orpc/server'
import * as z from 'zod'
import { InputCompanySchema, SimilarCompanySchema } from '../components'

export const getSimilar = os
  .route({
    method: 'GET',
    path: '/similar',
    tags: ['similar'],
    summary: 'Send a company website to receive a list of companies related to them.',
    successDescription: 'A successful operation',
  })
  .input(
    z.object({
      link: z.object({
        link: z.string().meta({ description: 'Any company website. Ex. apple.com' }),
      }),
      page: z
        .looseObject({
          link: z
            .string()
            .meta({
              description:
                'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
            })
            .exactOptional(),
        })
        .refine((val) => ['page'].every((key) => key in val))
        .default('0')
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      calls_per_month: z.string().exactOptional(),
      companies: z.array(SimilarCompanySchema).exactOptional(),
      count_remaining: z.string().exactOptional(),
      input_company: InputCompanySchema.exactOptional(),
      renewal_date: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
