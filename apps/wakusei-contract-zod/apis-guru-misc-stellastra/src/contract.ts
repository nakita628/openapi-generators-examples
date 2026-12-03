import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        user_email: z
          .string()
          .meta({
            description:
              "User's email must exist and must not use a professional domain (I.E., not from a free service).",
          }),
        user_name: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        rating: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
        ),
      }),
    )
    .output(
      z
        .object({
          data: z
            .string()
            .meta({ examples: ['Review posted successfully'] })
            .exactOptional(),
        })
        .meta({ description: '', examples: [{ data: 'Review posted successfully' }] }),
    ),
}
