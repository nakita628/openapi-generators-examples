import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MetaSchema,
  PaginatedMetaSchema,
  VerificationIdSchema,
  VerificationSchema,
  VerificationTypeSchema,
} from '../components'

export const getVerifications = os
  .route({
    method: 'GET',
    path: '/verifications',
    tags: ['Verifications'],
    summary: 'List verifications',
    description:
      "Returns a paginated list of verifications. Use the query parameters to page through results.\n\nFilter by `verification_type=onboarding` and use the returned verification's `status` to check whether your account is ready for live payments or needs action.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      verification_type: v.optional(VerificationTypeSchema),
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
    }),
  )
  .output(v.object({ data: v.array(VerificationSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVerificationsVerificationId = os
  .route({
    method: 'GET',
    path: '/verifications/{verification_id}',
    tags: ['Verifications'],
    summary: 'Get a verification',
    description:
      'Returns a verification using its ID.\n\nThe response includes the verification steps.',
    successDescription: 'The request has succeeded.',
  })
  .input(v.object({ verification_id: VerificationIdSchema }))
  .output(v.object({ data: VerificationSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
