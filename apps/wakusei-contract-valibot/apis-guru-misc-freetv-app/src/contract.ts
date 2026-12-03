import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ApiResponseSchema } from './components'

export const contract = {
  getServices: oc
    .route({
      method: 'GET',
      path: '/services',
      summary: 'Query the latest news',
      description: 'Get the current latest news to user',
    })
    .input(
      v.object({
        mobile: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        funcs: v.literal('getLatestNewsForChatGPT'),
      }),
    )
    .output(ApiResponseSchema),
}
