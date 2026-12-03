import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AmendmentActions2Schema,
  AmendmentAmendmentsSchema,
  AmendmentCosponsorsSchema,
  AmendmentNumberSchema,
  AmendmentSchema,
  AmendmentTextSchema,
} from '../components'

export const getAmendment = os
  .route({
    method: 'GET',
    path: '/amendment',
    tags: ['amendments'],
    summary: 'Returns a list of amendments sorted by date of latest action.',
    description: 'Returns a list of amendments sorted by date of latest action.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
    }),
  )
  .output(AmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongress = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}',
    tags: ['amendments'],
    summary:
      'Returns a list of amendments filtered by the specified congress, sorted by date of latest action.',
    description:
      'Returns a list of amendments filtered by the specified congress, sorted by date of latest action.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
    }),
  )
  .output(AmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentType = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}',
    tags: ['amendments'],
    summary:
      'Returns a list of amendments filtered by the specified congress and amendment type, sorted by date of latest action.',
    description:
      'Returns a list of amendments filtered by the specified congress and amendment type, sorted by date of latest action.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      amendmentType: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
    }),
  )
  .output(AmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumber = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}',
    tags: ['amendments'],
    summary: 'Returns detailed information for a specified amendment.',
    description: 'Returns detailed information for a specified amendment.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      amendmentType: v.string(),
      amendmentNumber: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fromDateTime: v.optional(v.string()),
      toDateTime: v.optional(v.string()),
    }),
  )
  .output(AmendmentNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberActions = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/actions',
    tags: ['amendments'],
    summary: 'Returns the list of actions on a specified amendment.',
    description: 'Returns the list of actions on a specified amendment.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      amendmentType: v.string(),
      amendmentNumber: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AmendmentActions2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberCosponsors = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/cosponsors',
    tags: ['amendments'],
    summary: 'Returns the list of cosponsors on a specified amendment.',
    description: 'Returns the list of cosponsors on a specified amendment.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      amendmentType: v.string(),
      amendmentNumber: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AmendmentCosponsorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberAmendments = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/amendments',
    tags: ['amendments'],
    summary: 'Returns the list of amendments to a specified amendment.',
    description: 'Returns the list of amendments to a specified amendment.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      amendmentType: v.string(),
      amendmentNumber: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AmendmentAmendmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAmendmentCongressAmendmentTypeAmendmentNumberText = os
  .route({
    method: 'GET',
    path: '/amendment/{congress}/{amendmentType}/{amendmentNumber}/text',
    tags: ['amendments'],
    summary:
      'Returns the list of text versions for a specified amendment from the 117th Congress onwards.',
    description:
      'Returns the list of text versions for a specified amendment from the 117th Congress onwards.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      congress: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 119 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(119),
      ),
      amendmentType: v.string(),
      amendmentNumber: v.string(),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(AmendmentTextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
