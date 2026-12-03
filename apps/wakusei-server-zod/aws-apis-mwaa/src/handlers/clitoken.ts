import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateCliTokenResponseSchema } from '../components'

export const postClitokenName = os
  .route({
    method: 'POST',
    path: '/clitoken/{Name}',
    description:
      'Creates a CLI token for the Airflow CLI. To learn more, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/call-mwaa-apis-cli.html">Creating an Apache Airflow CLI token</a>.',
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
  .output(CreateCliTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
