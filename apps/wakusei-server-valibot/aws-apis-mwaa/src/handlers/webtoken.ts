import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Name: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/),
        v.minCodePoints(1),
        v.maxCodePoints(80),
      ),
    }),
  )
  .output(CreateWebLoginTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
