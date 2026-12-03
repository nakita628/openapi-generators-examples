import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateWebLoginTokenResponseSchema } from '../components'

export const postWebtokenName = os
  .route({
    method: 'POST',
    path: '/webtoken/{Name}',
    description:
      'Creates a web login token for the Airflow Web UI. To learn more, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/call-mwaa-apis-web.html">Creating an Apache Airflow web login token</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .min(1)
        .max(80),
    }),
  )
  .output(CreateWebLoginTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
