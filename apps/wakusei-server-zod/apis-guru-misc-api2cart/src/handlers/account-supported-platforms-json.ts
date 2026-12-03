import { os } from '@orpc/server'
import * as z from 'zod'

export const getAccountSupportedPlatformsJson = os
  .route({
    method: 'GET',
    path: '/account.supported_platforms.json',
    tags: ['account'],
    description: 'Get list of supported platforms',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      result: z
        .object({
          supported_platforms: z
            .array(
              z.object({
                cart_id: z.string().exactOptional(),
                cart_method: z.string().exactOptional(),
                cart_name: z.string().exactOptional(),
                cart_versions: z.string().exactOptional(),
                params: z
                  .object({
                    additional: z
                      .array(
                        z.object({
                          description: z.string().exactOptional(),
                          name: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    required: z
                      .array(
                        z.array(
                          z.object({
                            description: z.string().exactOptional(),
                            name: z.string().exactOptional(),
                          }),
                        ),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
