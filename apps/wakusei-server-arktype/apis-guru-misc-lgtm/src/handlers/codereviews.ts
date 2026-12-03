import { os } from '@orpc/server'
import { type } from 'arktype'
import { CodeReviewSchema, OperationSchema } from '../components'

export const postCodereviewsProjectId = os
  .route({
    method: 'POST',
    path: '/codereviews/{project-id}',
    tags: ['Code reviews'],
    summary: 'Run code review for a patch',
    description:
      "Trigger the code review of a patch. This is available for projects with Git repositories.\n\nYour request must include:\n\n  * Identifier for the base commit\n  * Patch generated using `git diff --binary` (see [git diff](https://git-scm.com/docs/git-diff))\n  * Header `Content-Type: application/octet-stream`\n  * For both LGTM.com and LGTM Enterprise, an access token with the `codereviews:write` scope\n\nNote that if you make a request using Curl, you'll also need to add `--data-binary` to the request to ensure that the patch you supply in the body is sent with newlines unchanged.\nYou can track the progress of the review using the task result URL returned on creation of the task, or by calling the `/operations` endpoint with the operations identifier returned by the request. For more information, see [Get operation status](https://lgtm.com/help/lgtm/api/api-v1#opIdgetOperation). Alternatively, if you supply a callback URL you'll get a post-back automatically on completion of the review.\n\nWhen the review is complete, you can access the results using the task result URL.\n",
    successStatus: 202,
    successDescription: 'Accepted. Code review triggered. Tracking data returned.',
  })
  .input(
    type({
      'project-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      base: type('string'),
      'external-id': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'review-url?': type('string'),
      'callback-url?': type('string'),
      'callback-secret?': type('string'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCodereviewsReviewId = os
  .route({
    method: 'GET',
    path: '/codereviews/{review-id}',
    tags: ['Code reviews'],
    summary: 'Get results of code review',
    description:
      "Get the results of a code review using the review identifier for the task.\n\nWhen you request a code review, the response includes a task result URL of the form: `/codereviews/{review-id}`.\n\nThis endpoint reports the results of a complete code review, or the status of a review  that's still in progress.\n",
    successDescription: 'Success. Requested data returned.',
  })
  .input(type({ 'review-id': type('string') }))
  .output(type(CodeReviewSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
