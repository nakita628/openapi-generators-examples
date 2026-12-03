import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemDtoSchema,
  BaseItemKindSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
  MediaTypeSchema,
  SortOrderSchema,
} from '../components'

export const getYears = os
  .route({
    method: 'GET',
    path: '/Years',
    tags: ['Year'],
    summary: 'Get years.',
    successDescription: 'Year query returned.',
  })
  .input(
    z.object({
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sortOrder: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SortOrderSchema),
        )
        .exactOptional(),
      parentId: z.uuid().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      excludeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      mediaTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaTypeSchema),
        )
        .exactOptional(),
      sortBy: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemSortBySchema),
        )
        .exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      recursive: z.stringbool().default(true).exactOptional(),
      enableImages: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getYearsYear = os
  .route({
    method: 'GET',
    path: '/Years/{year}',
    tags: ['Year'],
    summary: 'Gets a year.',
    successDescription: 'Year returned.',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      userId: z.uuid().exactOptional(),
    }),
  )
  .output(BaseItemDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
