import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSessions = os
  .route({
    method: 'POST',
    path: '/sessions/',
    tags: ['Session Management'],
    summary: 'Update Order Configuration',
    description:
      'Updates the Order Configuration. You should use this route every time you edit a configuration value',
  })
  .input(
    v.pipe(
      v.object({
        public: v.pipe(
          v.object({
            customSessionKeys: v.pipe(
              v.optional(
                v.object({
                  value: v.pipe(
                    v.optional(v.string(), ''),
                    v.description('Order Configuration criteria'),
                  ),
                }),
                { value: '{"state":"ES","orderType":"res"}' },
              ),
              v.description('Contains every schema criteria. This is a serialized JSON object'),
            ),
          }),
          v.description('Object to register session criteria'),
        ),
      }),
      v.description(''),
    ),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
