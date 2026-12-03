import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      Name: type('string')
        .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
    }),
  )
  .output(CreateCliTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
