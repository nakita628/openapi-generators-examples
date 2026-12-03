import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListMFADeviceTags = os
  .route({
    method: 'GET',
    path: '/#Action=ListMFADeviceTags',
    description:
      'Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA) device. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SerialNumber: v.pipe(
        v.string(),
        v.regex(/[\w+=\/:,.@-]+/),
        v.minCodePoints(9),
        v.maxCodePoints(256),
      ),
      Marker: v.optional(
        v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
      ),
      MaxItems: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      Action: v.literal('ListMFADeviceTags'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListMFADeviceTags = os
  .route({
    method: 'POST',
    path: '/#Action=ListMFADeviceTags',
    description:
      'Lists the tags that are attached to the specified IAM virtual multi-factor authentication (MFA) device. The returned list of tags is sorted by tag key. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the <i>IAM User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxItems: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('ListMFADeviceTags'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
