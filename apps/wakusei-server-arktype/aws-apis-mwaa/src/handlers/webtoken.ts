import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      Name: type('string')
        .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
    }),
  )
  .output(CreateWebLoginTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
