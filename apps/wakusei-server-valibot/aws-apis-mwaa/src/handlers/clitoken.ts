import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Name: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(80),
      ),
    }),
  )
  .output(CreateCliTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
