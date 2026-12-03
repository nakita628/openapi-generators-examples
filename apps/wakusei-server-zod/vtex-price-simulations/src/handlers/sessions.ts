import { os } from '@orpc/server'
import * as z from 'zod'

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
    z
      .object({
        public: z
          .object({
            customSessionKeys: z
              .object({
                value: z.string().default('').meta({ description: 'Order Configuration criteria' }),
              })
              .default({ value: '{"state":"ES","orderType":"res"}' })
              .meta({
                description: 'Contains every schema criteria. This is a serialized JSON object',
              }),
          })
          .meta({ description: 'Object to register session criteria' }),
      })
      .meta({ description: '' }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
