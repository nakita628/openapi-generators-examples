import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'verification_type?': VerificationTypeSchema,
      'order_by?': type('string'),
    }),
  )
  .output(type({ data: type(VerificationSchema).array(), meta: PaginatedMetaSchema }))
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
  .input(type({ verification_id: VerificationIdSchema }))
  .output(type({ data: VerificationSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
