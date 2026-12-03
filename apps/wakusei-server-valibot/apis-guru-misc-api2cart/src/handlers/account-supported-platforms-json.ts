import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAccountSupportedPlatformsJson = os
  .route({
    method: 'GET',
    path: '/account.supported_platforms.json',
    tags: ['account'],
    description: 'Get list of supported platforms',
    successDescription: 'successful operation',
  })
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            supported_platforms: v.array(
              v.partial(
                v.object({
                  cart_id: v.string(),
                  cart_method: v.string(),
                  cart_name: v.string(),
                  cart_versions: v.string(),
                  params: v.partial(
                    v.object({
                      additional: v.array(
                        v.partial(v.object({ description: v.string(), name: v.string() })),
                      ),
                      required: v.array(
                        v.array(v.partial(v.object({ description: v.string(), name: v.string() }))),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
