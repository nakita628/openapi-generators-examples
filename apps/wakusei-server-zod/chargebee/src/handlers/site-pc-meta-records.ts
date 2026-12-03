import { os } from '@orpc/server'
import * as z from 'zod'
import { SitePcMetaRecordSchema } from '../components'

export const getSitePcMetaRecords = os
  .route({
    method: 'GET',
    path: '/site_pc_meta_records',
    tags: ['site_pc_meta_records'],
    summary: 'List site pc meta records',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ description: 'The number of resources to be returned.' })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({
          description:
            "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                site_pc_meta_record: SitePcMetaRecordSchema.meta({
                  description: 'Resource object representing site_pc_meta_record',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
