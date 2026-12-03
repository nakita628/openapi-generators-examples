import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListTypeVersions = os
  .route({
    method: 'GET',
    path: '/#Action=ListTypeVersions',
    description: 'Returns summary information about the versions of an extension.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
      TypeName: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
          v.minCodePoints(10),
          v.maxCodePoints(204),
        ),
      ),
      Arn: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
          ),
          v.maxCodePoints(1024),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      DeprecatedStatus: v.optional(v.picklist(['LIVE', 'DEPRECATED'])),
      PublisherId: v.optional(
        v.pipe(v.string(), v.regex(/[0-9a-zA-Z]{12,40}/), v.minCodePoints(1), v.maxCodePoints(40)),
      ),
      Action: v.literal('ListTypeVersions'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListTypeVersions = os
  .route({
    method: 'POST',
    path: '/#Action=ListTypeVersions',
    description: 'Returns summary information about the versions of an extension.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('ListTypeVersions'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
