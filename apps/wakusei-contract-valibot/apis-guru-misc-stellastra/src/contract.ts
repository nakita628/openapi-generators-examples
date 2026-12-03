import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postPostReview: oc
    .route({
      method: 'POST',
      path: '/post-review',
      summary: "Posts the user's review to Stellastra",
      successDescription:
        'A response code of 200 means the request was succesful, and the user has been sent an email confirming their review.',
    })
    .input(
      v.object({
        user_email: v.pipe(
          v.string(),
          v.description(
            "User's email must exist and must not use a professional domain (I.E., not from a free service).",
          ),
        ),
        user_name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        rating: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1, 2, 3, 4, 5] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.string(), v.metadata({ examples: ['Review posted successfully'] })),
          }),
        ),
        v.description(''),
        v.metadata({ examples: [{ data: 'Review posted successfully' }] }),
      ),
    ),
}
